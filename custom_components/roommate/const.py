"""Konstanter for RoomMate."""

DOMAIN = "roommate"
STORAGE_KEY = "roommate.plan"
STORAGE_VERSION = 2
STATIC_URL = "/roommate_static"
PANEL_URL = "roommate"
MAX_PLAN_BYTES = 3_000_000
# Må bruges i alle projekter: https://wiki.openstreetmap.org/wiki/Overpass_API
OVERPASS_URL = "https://overpass.private.coffee/api/interpreter"
# Den fælles nøgle, som Klimadatastyrelsen selv anbefaler, indtil de får brugerstyring
ADDRESS_URL = "https://adressevaelger.dk/husnumre"
ADDRESS_TOKEN = "adressevaelger123"
BBR_URL = "https://graphql.datafordeler.dk/BBR/v3"
MODELS_KEY = "roommate.models"
CONF_SKETCHFAB_KEY = "sketchfab_key"
CONF_POLYPIZZA_KEY = "polypizza_key"
CONF_BBR_KEY = "bbr_key"
CONF_ADDRESS_TOKEN = "address_token"
BACKUP = 1  # udgaven af indholdet i en backup
