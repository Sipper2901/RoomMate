"""Fælles testopsætning."""

import pytest

import custom_components  # noqa: F401  (skal hentes herfra, før testmiljøets egen mappe)


@pytest.fixture(autouse=True)
def _custom(request):
    if "recorder_mock" in request.fixturenames:
        request.getfixturevalue("recorder_mock")  # skal være klar før Home Assistant
    request.getfixturevalue("enable_custom_integrations")
    yield
