"""Rum, der er fugtige flere dage i træk."""

from datetime import timedelta

import pytest
from homeassistant.components.recorder.models import StatisticMeanType
from homeassistant.components.recorder.statistics import async_import_statistics
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import async_mock_service
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)
from test_more import ready

from custom_components.roommate.damp import Damp, clean


async def test_fugtigt_i_dagevis(recorder_mock, hass, hass_ws_client) -> None:
    hass.config.language = "da"
    mate, _, room = await ready(hass, hass_ws_client, [("sensor.fugt", "sensor")])
    kind = {"device_class": "humidity", "unit_of_measurement": "%"}
    hass.states.async_set("sensor.fugt", "50", kind)
    sent = async_mock_service(hass, "notify", "mobile_app_a")
    guard = mate.guard
    await guard.change({"phones": ["mobile_app_a"], "damp": 0})
    noon = dt_util.start_of_local_day() + timedelta(hours=12)
    first = dt_util.start_of_local_day(noon.date() - timedelta(days=3))
    meta = {
        "statistic_id": "sensor.fugt", "source": "recorder", "name": None, "has_sum": False,
        "unit_of_measurement": "%", "unit_class": None, "has_mean": True,
        "mean_type": StatisticMeanType.ARITHMETIC,
    }  # fmt: skip

    async def fill(days):
        rows = [
            {"start": first + timedelta(hours=h), "mean": float(days[h // 24])}
            for h in range(24 * len(days))
        ]
        async_import_statistics(hass, meta, rows)
        await async_wait_recording_done(hass)

    await fill([70, 64, 80])  # én dag var god nok
    await guard._check_wet(noon)
    await hass.async_block_till_done()
    assert not sent and not guard.for_today()
    await guard._check_wet(noon)  # kun én gang om dagen
    guard.damp.known["day"] = ""
    await fill([70, 68, 80])
    await guard._check_wet(noon.replace(hour=9))
    assert not guard.for_today()
    await guard._check_wet(noon)
    await hass.async_block_till_done()
    assert sent[0].data["title"].startswith("Fugtigt i flere dage: ")
    assert "68 %" in sent[0].data["message"]
    assert guard.for_today()[0]["entities"] == ["sensor.fugt"]
    guard.damp.known["day"] = ""
    await guard._check_wet(noon)  # det samme rum bliver ikke nævnt igen med det samme
    await hass.async_block_till_done()
    assert len(sent) == 1

    # Det er husket efter en genstart, og med en højere grænse er rummet fint
    again = Damp(hass, mate.house)
    await again.load()
    assert again.rooms(65) and not again.rooms(70) and not again.rooms(0)
    await guard.change({"phones": ["mobile_app_a"], "wet": 0})
    assert not guard.for_today()


@pytest.mark.parametrize(
    "bad", [None, [], {"rooms": 1}, {"rooms": {"a": 1, "b": {"avg": "x"}}, "day": 4}]
)
def test_en_fil_med_vrøvl(bad) -> None:
    assert clean(bad) == {"day": "", "rooms": {}}
