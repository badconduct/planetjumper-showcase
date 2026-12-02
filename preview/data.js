window.PJ_DATA = {
  "origins": [
    {
      "key": "GRAVBORN",
      "name": "Gravborn",
      "suit": "Breaker Suit",
      "portrait": "PJOGRAV",
      "paperdoll": {
        "base": "PJGPD",
        "field": "PJGFST",
        "spare": "PJGFOU"
      },
      "focus": "Punk salvage clans",
      "starter": "Repair and reusable gear specialist.",
      "rig": "channeler",
      "traits": [
        "Reusable gear bonus",
        "Stronger field repairs"
      ],
      "deployment_slots": 2,
      "hp": 90,
      "durability": 80,
      "move": 110,
      "grams": 9000,
      "load": 3,
      "armorDR": 34,
      "limit": 13,
      "starterWeapon": "rivet-pistol",
      "wearables": [
        1,
        4
      ],
      "helmet": "Welder Mk-I",
      "boots": "Mag-Tread Boots",
      "backdrop": "pjgdeck",
      "chart": "pjgmap",
      "tabs": [
        "pjgnv0",
        "pjgnv1",
        "pjgnv2",
        "pjgnv3",
        "pjgnv5",
        "pjgnv4",
        "pjgnv6"
      ]
    },
    {
      "key": "VAMPIRES",
      "name": "Vampires",
      "suit": "Eclipse Suit",
      "portrait": "PJOVAMP",
      "loadout_avatar": "PJVAVMP",
      "paperdoll": {
        "base": "PJVPD",
        "field": "PJVECL",
        "spare": "PJVFOU"
      },
      "focus": "Goth estate runners",
      "starter": "Fast melee fighter.",
      "rig": "striker",
      "traits": [
        "Stronger melee attacks",
        "Physical hits heal you"
      ],
      "deployment_slots": 1,
      "hp": 85,
      "durability": 75,
      "move": 125,
      "grams": 8000,
      "load": 2,
      "armorDR": 39,
      "limit": 10,
      "starterWeapon": "vesper-pistol",
      "wearables": [
        1,
        3
      ],
      "helmet": "Nocturne Visor",
      "boots": "Springheel Boots",
      "backdrop": "pjvestat",
      "chart": "pjvdial",
      "tabs": [
        "pjvhome",
        "pjvstar",
        "pjvgear",
        "pjvjobs",
        "pjvfix",
        "pjvshop",
        "pjvopts"
      ]
    },
    {
      "key": "CYBORGS",
      "name": "Cyborgs",
      "suit": "Workshop Suit",
      "portrait": "PJOCYBR",
      "paperdoll": {
        "base": "PJCPD",
        "field": "PJCFST",
        "spare": "PJCFOU"
      },
      "focus": "Workshop athletes",
      "starter": "Balanced armor and mobility.",
      "rig": "mechanic",
      "traits": [],
      "deployment_slots": 1,
      "hp": 100,
      "durability": 95,
      "move": 100,
      "grams": 12000,
      "load": 3,
      "armorDR": 39,
      "limit": 13,
      "starterWeapon": "coil-pistol",
      "wearables": [
        2,
        3
      ],
      "helmet": "Coilglass H-7",
      "boots": "Trackframe Greaves",
      "backdrop": "pjcdeck",
      "chart": "pjcmap",
      "tabs": [
        "pjcnv0",
        "pjcnv1",
        "pjcnv2",
        "pjcnv3",
        "pjcnv5",
        "pjcnv4",
        "pjcnv6"
      ]
    },
    {
      "key": "DAYBREAK",
      "name": "Daybreak League",
      "suit": "Rescue Suit",
      "portrait": "PJODAWN",
      "paperdoll": {
        "base": "PJDPD",
        "field": "PJDFST",
        "spare": "PJDFOU"
      },
      "focus": "Broadcast rescue crews",
      "starter": "Heavy armor and a steady pace.",
      "rig": "vanguard",
      "traits": [],
      "deployment_slots": 1,
      "hp": 120,
      "durability": 120,
      "move": 85,
      "grams": 15000,
      "load": 4,
      "armorDR": 46,
      "limit": 16,
      "starterWeapon": "cadet-pistol",
      "wearables": [
        1,
        4
      ],
      "helmet": "Surveyor H-2",
      "boots": "Anchor Boots",
      "backdrop": "pjddeck",
      "chart": "pjdmap",
      "tabs": [
        "pjdnv0",
        "pjdnv1",
        "pjdnv2",
        "pjdnv3",
        "pjdnv5",
        "pjdnv4",
        "pjdnv6"
      ]
    }
  ],
  "weapons": {
    "vesper-pistol": {
      "id": "vesper-pistol",
      "name": "Vesper Pistol",
      "faction": "Vampires",
      "family": "pistol",
      "load": 1,
      "damage": [
        10,
        16
      ],
      "delivery": "hitscan",
      "supply": "cartridge",
      "range_m": 18,
      "cycle_tics": 13,
      "clip": 14,
      "reload_tics": 35,
      "reload_style": "magazine",
      "market": {
        "id": 1,
        "price": 220,
        "grams": 1600,
        "durability": 85,
        "cone": 30
      },
      "rank": 1,
      "source": "Hearth Market",
      "price": 220,
      "durability": 85,
      "grams": 1600,
      "cone": 30,
      "art": "pjic1"
    },
    "rivet-pistol": {
      "id": "rivet-pistol",
      "name": "Rivet Pistol",
      "faction": "Gravborn",
      "family": "pistol",
      "load": 1,
      "damage": [
        15,
        22
      ],
      "delivery": "hitscan",
      "supply": "cartridge",
      "range_m": 15,
      "cycle_tics": 13,
      "clip": 8,
      "reload_tics": 46,
      "reload_style": "magazine",
      "market": {
        "id": 2,
        "price": 300,
        "grams": 2200,
        "durability": 120,
        "cone": 45
      },
      "rank": 1,
      "source": "Hearth Market",
      "price": 300,
      "durability": 120,
      "grams": 2200,
      "cone": 45,
      "art": "pjic2"
    },
    "coil-pistol": {
      "id": "coil-pistol",
      "name": "Coil Pistol",
      "faction": "Cyborgs",
      "family": "pistol",
      "load": 1,
      "damage": [
        11,
        17
      ],
      "delivery": "hitscan",
      "supply": "cartridge",
      "range_m": 19,
      "cycle_tics": 11,
      "clip": 18,
      "reload_tics": 42,
      "reload_style": "magazine",
      "market": {
        "id": 3,
        "price": 380,
        "grams": 2000,
        "durability": 105,
        "cone": 28
      },
      "rank": 1,
      "source": "Hearth Market",
      "price": 380,
      "durability": 105,
      "grams": 2000,
      "cone": 28,
      "art": "pjic3"
    },
    "cadet-pistol": {
      "id": "cadet-pistol",
      "name": "Cadet Pistol",
      "faction": "Daybreak League",
      "family": "pistol",
      "load": 2,
      "damage": [
        22,
        30
      ],
      "delivery": "hitscan",
      "supply": "cartridge",
      "range_m": 28,
      "cycle_tics": 18,
      "clip": 7,
      "reload_tics": 77,
      "reload_style": "magazine",
      "market": {
        "id": 4,
        "price": 560,
        "grams": 3100,
        "durability": 100,
        "cone": 12
      },
      "rank": 1,
      "source": "Hearth Market",
      "price": 560,
      "durability": 100,
      "grams": 3100,
      "cone": 12,
      "art": "pjic4"
    },
    "laser-pistol": {
      "id": "laser-pistol",
      "name": "Laser Pistol",
      "faction": null,
      "family": "pistol",
      "load": 1,
      "damage": [
        13,
        19
      ],
      "delivery": "beam",
      "supply": "heat",
      "range_m": 22,
      "cycle_tics": 15,
      "rank": 4,
      "source": "Energy-region contracts or specialist Market",
      "thermal": {
        "capacity": 100,
        "gain": 12,
        "gain_unit": "per trigger",
        "cooling_per_s": 18,
        "cutoff": 100,
        "reset": 60
      },
      "price": 400,
      "durability": 90,
      "grams": 1950,
      "cone": 0,
      "art": "pjic3"
    },
    "shotgun": {
      "title": "Shotgun",
      "load": 3,
      "sprite": "SHTGA0",
      "grams": 5000,
      "clip_size": 6,
      "reload_tics": 18,
      "reload_style": "shell",
      "name": "Shotgun",
      "clip": 6,
      "durability": 100,
      "damage": [
        3,
        10
      ],
      "pellets": 7,
      "art": "pjic5",
      "price": 300
    },
    "cinder-vesper": {
      "name": "Cinder Vesper",
      "level": 6,
      "rarity": "BLUE",
      "scrap_credits": 90,
      "replacement_credits": 320,
      "damage": [
        12,
        18
      ],
      "clip": 8,
      "reload_tics": 49,
      "grams": 2000,
      "load": 2,
      "durability": 85,
      "range_m": 14,
      "cone": 30,
      "cycle_tics": 13,
      "price": 320,
      "art": "pjic1"
    }
  },
  "market": [
    "vesper-pistol",
    "rivet-pistol",
    "coil-pistol",
    "cadet-pistol",
    "laser-pistol"
  ],
  "wearables": [
    {
      "id": 1,
      "slot": "helmet",
      "name": "Surveyor H-2",
      "load": 1,
      "grams": 700,
      "layers": {
        "GRAVBORN": "PJGH2",
        "VAMPIRES": "PJVH2",
        "CYBORGS": "PJCH2",
        "DAYBREAK": "PJDH2"
      }
    },
    {
      "id": 2,
      "slot": "helmet",
      "name": "Coilglass H-7",
      "load": 1,
      "grams": 1300,
      "layers": {
        "GRAVBORN": "PJGH7",
        "VAMPIRES": "PJVH7",
        "CYBORGS": "PJCH7",
        "DAYBREAK": "PJDH7"
      }
    },
    {
      "id": 3,
      "slot": "boots",
      "name": "Springheel Boots",
      "load": 1,
      "grams": 900,
      "layers": {
        "GRAVBORN": "PJGSPR",
        "VAMPIRES": "PJVSPR",
        "CYBORGS": "PJCSPR",
        "DAYBREAK": "PJDSPR"
      }
    },
    {
      "id": 4,
      "slot": "boots",
      "name": "Anchor Boots",
      "load": 1,
      "grams": 1900,
      "layers": {
        "GRAVBORN": "PJGANC",
        "VAMPIRES": "PJVANC",
        "CYBORGS": "PJCANC",
        "DAYBREAK": "PJDANC"
      }
    }
  ],
  "abilities": [
    {
      "id": 1,
      "key": "FIELD_REPAIR",
      "name": "Field Repair",
      "origin": "GRAVBORN",
      "world": null,
      "effect": [
        "Patch worn armor on site.",
        "Better use of repair gear."
      ]
    },
    {
      "id": 2,
      "key": "BITE",
      "name": "Bite",
      "origin": "VAMPIRES",
      "world": null,
      "effect": [
        "Q winds up a close strike.",
        "Heals on hit."
      ]
    },
    {
      "id": 3,
      "key": "NANOBOT_REPAIR",
      "name": "Nanobot Repair",
      "origin": "CYBORGS",
      "world": null,
      "effect": [
        "Nanobots repair your armor.",
        "Kills recharge the ability."
      ]
    },
    {
      "id": 4,
      "key": "CHARGE",
      "name": "Charge",
      "origin": "DAYBREAK",
      "world": null,
      "effect": [
        "Rush through without stopping.",
        "Damage targets in your path.",
        "You are briefly invulnerable."
      ]
    },
    {
      "id": 5,
      "key": "SHIELD_PULSE",
      "name": "Shield Pulse",
      "origin": null,
      "world": "Hearth",
      "effect": [
        "Raise a temporary shield."
      ]
    }
  ],
  "economy": {
    "starting_credits": 1000,
    "armor_point_credits": 2,
    "armor_reduction_percent": 39,
    "ballistic_point_credits": 2,
    "pistol_replacement_credits": 180,
    "shotgun_replacement_credits": 300,
    "laser_point_credits": 10,
    "health_point_credits": 10,
    "bullet_credits": 1,
    "shell_credits": 3,
    "suit_replacement_credits": 450,
    "laser_replacement_credits": 1100
  },
  "balance": {
    "hp_gear_per_thousand_per_level": 40,
    "enemy_damage_per_thousand_per_level": 32,
    "rarity_per_thousand_per_tier": 150,
    "sentry_base_hp": 50,
    "guard_base_hp": 90,
    "heavy_base_hp": 170,
    "credits_per_level": 20
  },
  "reserve": {
    "bullets": 80,
    "shells": 24
  },
  "ammoGrams": {
    "bullets": 15,
    "shells": 35
  },
  "contracts": [
    {
      "map": "MAP01",
      "site": "Proving Ground",
      "threat": "Range hostile",
      "threat_sprite": "TROOA1",
      "note": "Fixed training room",
      "payout_credits": 1000,
      "objective": "Eliminate the firing-range hostile",
      "environment": "Firing range",
      "enemy": "Range intruder",
      "salvage_terms": "Contract gear if offered"
    },
    {
      "map": "PJARENA",
      "site": "Arena Waves",
      "threat": "Daybreak League squad",
      "threat_sprite": "PDCGM0",
      "note": "Recover the leaders' drops",
      "payout_credits": 1600,
      "objective": "Clear all three enemy waves",
      "environment": "Industrial arena",
      "enemy": "Daybreak League",
      "salvage_terms": "Recover leader drops"
    },
    {
      "map": "PJMAZE",
      "site": "Key Hunt",
      "threat": "Key guardian",
      "threat_sprite": "HEADA1",
      "note": "Defeat the guardian to escape",
      "payout_credits": 1400,
      "objective": "Red, blue, then yellow",
      "environment": "Station maze",
      "enemy": "Vampires and key guardian",
      "salvage_terms": "Search for supply caches"
    }
  ],
  "cinder": [
    {
      "site": "Cinder Survey",
      "objective": "Survey the shelter. Extract at Pad A.",
      "environment": "Cinder caldera",
      "enemy": "Scattered sentries",
      "payout_credits": 1000
    },
    {
      "site": "Cinder Hunt",
      "objective": "Defeat three guards. Extract at Pad B.",
      "environment": "Cinder caldera",
      "enemy": "Three guards and sentries",
      "payout_credits": 1400
    },
    {
      "site": "Cinder Holdout",
      "objective": "Clear 3 waves. Extract at Pad A.",
      "environment": "Cinder caldera",
      "enemy": "Vampire guards and razors",
      "payout_credits": 1600
    }
  ],
  "modules": {
    "arena.servo": {
      "id": 1,
      "key": "arena.servo",
      "name": "Servo module",
      "slot": "body_armor",
      "level": 1,
      "sprite": "PMAPA0",
      "grams": 250,
      "move_percent": 10,
      "armor_points": 0
    },
    "hearth.bastion": {
      "id": 2,
      "key": "hearth.bastion",
      "name": "Bastion liner",
      "slot": "body_armor",
      "level": 1,
      "sprite": "ARM1A0",
      "grams": 250,
      "move_percent": 0,
      "armor_points": 8
    },
    "cinder.runner": {
      "id": 3,
      "key": "cinder.runner",
      "name": "Runner linkage",
      "slot": "body_armor",
      "level": 6,
      "sprite": "PMAPA0",
      "grams": 250,
      "move_percent": 15,
      "armor_points": -4
    },
    "cinder.braces": {
      "id": 4,
      "key": "cinder.braces",
      "name": "Tread braces",
      "slot": "body_armor",
      "level": 6,
      "sprite": "BON2A0",
      "grams": 250,
      "move_percent": 6,
      "armor_points": 3
    }
  },
  "pools": {
    "1": {
      "3": 3,
      "4": 2
    }
  },
  "firsts": {
    "0": 2
  },
  "hpPerClear": 1,
  "rankGains": {
    "HEALTH": 2,
    "ARMOR": 1
  },
  "worlds": [
    {
      "name": "Hearth",
      "star": "Sol",
      "xy": [
        0,
        0
      ],
      "level": 1,
      "sector": null,
      "links": [
        1,
        2,
        4,
        5
      ]
    },
    {
      "name": "Cinder",
      "star": "Alpha Centauri",
      "xy": [
        -21,
        0
      ],
      "level": 6,
      "sector": "VAMPIRES",
      "links": [
        0,
        3
      ]
    },
    {
      "name": "Shale",
      "star": "Wolf 359",
      "xy": [
        23,
        1
      ],
      "level": 6,
      "sector": "DAYBREAK",
      "links": [
        0,
        6
      ]
    },
    {
      "name": "Harbor",
      "star": "Luyten's Star",
      "xy": [
        -35,
        -8
      ],
      "level": 9,
      "sector": "VAMPIRES",
      "links": [
        1,
        9,
        12,
        13
      ]
    },
    {
      "name": "Kiln",
      "star": "Ross 128",
      "xy": [
        4,
        29
      ],
      "level": 6,
      "sector": "GRAVBORN",
      "links": [
        0,
        7
      ]
    },
    {
      "name": "Ember",
      "star": "Barnard's Star",
      "xy": [
        -4,
        -25
      ],
      "level": 6,
      "sector": "CYBORGS",
      "links": [
        0,
        8,
        12
      ]
    },
    {
      "name": "Cairn",
      "star": "Barnard's Star",
      "xy": [
        31,
        -16
      ],
      "level": 9,
      "sector": "DAYBREAK",
      "links": [
        2,
        8,
        10,
        14
      ]
    },
    {
      "name": "Ochre",
      "star": "Barnard's Star",
      "xy": [
        -9,
        33
      ],
      "level": 9,
      "sector": "GRAVBORN",
      "links": [
        4,
        9,
        11
      ]
    },
    {
      "name": "Palisade",
      "star": "Barnard's Star",
      "xy": [
        19,
        -29
      ],
      "level": 9,
      "sector": "CYBORGS",
      "links": [
        5,
        6,
        12,
        16
      ]
    },
    {
      "name": "Drift",
      "star": "Epsilon Eridani",
      "xy": [
        -34,
        25
      ],
      "level": 13,
      "sector": "VAMPIRES",
      "links": [
        3,
        7,
        13,
        17
      ]
    },
    {
      "name": "Basalt",
      "star": "Epsilon Eridani",
      "xy": [
        43,
        8
      ],
      "level": 13,
      "sector": "DAYBREAK",
      "links": [
        6,
        14,
        15
      ]
    },
    {
      "name": "Slag",
      "star": "Epsilon Eridani",
      "xy": [
        1,
        45
      ],
      "level": 13,
      "sector": "GRAVBORN",
      "links": [
        7,
        15,
        19
      ]
    },
    {
      "name": "Moraine",
      "star": "Epsilon Eridani",
      "xy": [
        -6,
        -40
      ],
      "level": 13,
      "sector": "CYBORGS",
      "links": [
        3,
        5,
        8,
        20
      ]
    },
    {
      "name": "Lumen",
      "star": "Tau Ceti",
      "xy": [
        -54,
        -9
      ],
      "level": 17,
      "sector": "VAMPIRES",
      "links": [
        3,
        9,
        17
      ]
    },
    {
      "name": "Threshold",
      "star": "Tau Ceti",
      "xy": [
        46,
        -18
      ],
      "level": 17,
      "sector": "DAYBREAK",
      "links": [
        6,
        10,
        18
      ]
    },
    {
      "name": "Silt",
      "star": "Tau Ceti",
      "xy": [
        24,
        44
      ],
      "level": 17,
      "sector": "GRAVBORN",
      "links": [
        10,
        11,
        19
      ]
    },
    {
      "name": "Anvil",
      "star": "Tau Ceti",
      "xy": [
        27,
        -45
      ],
      "level": 17,
      "sector": "CYBORGS",
      "links": [
        8,
        20
      ]
    },
    {
      "name": "Gleam",
      "star": "Sirius",
      "xy": [
        -58,
        4
      ],
      "level": 21,
      "sector": "VAMPIRES",
      "links": [
        9,
        13,
        21
      ]
    },
    {
      "name": "Frostline",
      "star": "Sirius",
      "xy": [
        50,
        -32
      ],
      "level": 21,
      "sector": "DAYBREAK",
      "links": [
        14,
        22
      ]
    },
    {
      "name": "Mirror",
      "star": "Sirius",
      "xy": [
        -4,
        60
      ],
      "level": 21,
      "sector": "GRAVBORN",
      "links": [
        11,
        15,
        23
      ]
    },
    {
      "name": "Needle",
      "star": "Sirius",
      "xy": [
        -6,
        -64
      ],
      "level": 21,
      "sector": "CYBORGS",
      "links": [
        12,
        16,
        24
      ]
    },
    {
      "name": "Beacon",
      "star": "Procyon",
      "xy": [
        -74,
        -4
      ],
      "level": 25,
      "sector": "VAMPIRES",
      "links": [
        17,
        25
      ]
    },
    {
      "name": "Rift",
      "star": "Procyon",
      "xy": [
        59,
        33
      ],
      "level": 25,
      "sector": "DAYBREAK",
      "links": [
        18,
        26
      ]
    },
    {
      "name": "Dustfall",
      "star": "Procyon",
      "xy": [
        -29,
        63
      ],
      "level": 25,
      "sector": "GRAVBORN",
      "links": [
        19,
        27
      ]
    },
    {
      "name": "Vector",
      "star": "Procyon",
      "xy": [
        -21,
        -70
      ],
      "level": 25,
      "sector": "CYBORGS",
      "links": [
        20,
        32
      ]
    },
    {
      "name": "Spindle",
      "star": "Altair",
      "xy": [
        -80,
        -22
      ],
      "level": 29,
      "sector": "VAMPIRES",
      "links": [
        21,
        29,
        32
      ]
    },
    {
      "name": "Gantry",
      "star": "Altair",
      "xy": [
        64,
        46
      ],
      "level": 29,
      "sector": "DAYBREAK",
      "links": [
        22,
        30
      ]
    },
    {
      "name": "Slate",
      "star": "Altair",
      "xy": [
        -20,
        77
      ],
      "level": 29,
      "sector": "GRAVBORN",
      "links": [
        23,
        31
      ]
    },
    {
      "name": "Causeway",
      "star": "Altair",
      "xy": [
        30,
        -74
      ],
      "level": 29,
      "sector": "CYBORGS",
      "links": [
        36
      ]
    },
    {
      "name": "Halo",
      "star": "Vega",
      "xy": [
        -85,
        20
      ],
      "level": 33,
      "sector": "VAMPIRES",
      "links": [
        25,
        33
      ]
    },
    {
      "name": "Spur",
      "star": "Vega",
      "xy": [
        87,
        30
      ],
      "level": 33,
      "sector": "DAYBREAK",
      "links": [
        26,
        34,
        35
      ]
    },
    {
      "name": "Gloam",
      "star": "Vega",
      "xy": [
        13,
        89
      ],
      "level": 33,
      "sector": "GRAVBORN",
      "links": [
        27,
        35
      ]
    },
    {
      "name": "Citadel",
      "star": "Vega",
      "xy": [
        -43,
        -79
      ],
      "level": 33,
      "sector": "CYBORGS",
      "links": [
        24,
        25,
        40
      ]
    },
    {
      "name": "Sable",
      "star": "Fomalhaut",
      "xy": [
        -84,
        52
      ],
      "level": 37,
      "sector": "VAMPIRES",
      "links": [
        29,
        37,
        39
      ]
    },
    {
      "name": "Latch",
      "star": "Fomalhaut",
      "xy": [
        102,
        -6
      ],
      "level": 37,
      "sector": "DAYBREAK",
      "links": [
        30,
        38
      ]
    },
    {
      "name": "Farpoint",
      "star": "Fomalhaut",
      "xy": [
        52,
        83
      ],
      "level": 37,
      "sector": "GRAVBORN",
      "links": [
        30,
        31,
        39,
        43
      ]
    },
    {
      "name": "Spire",
      "star": "Fomalhaut",
      "xy": [
        20,
        -98
      ],
      "level": 37,
      "sector": "CYBORGS",
      "links": [
        28,
        38,
        44
      ]
    },
    {
      "name": "Flint",
      "star": "Arcturus",
      "xy": [
        -109,
        0
      ],
      "level": 41,
      "sector": "VAMPIRES",
      "links": [
        33,
        45
      ]
    },
    {
      "name": "Tor",
      "star": "Arcturus",
      "xy": [
        101,
        -35
      ],
      "level": 41,
      "sector": "DAYBREAK",
      "links": [
        34,
        36,
        42,
        46
      ]
    },
    {
      "name": "Badlands",
      "star": "Arcturus",
      "xy": [
        -57,
        92
      ],
      "level": 41,
      "sector": "GRAVBORN",
      "links": [
        33,
        35,
        43
      ]
    },
    {
      "name": "Furnace",
      "star": "Arcturus",
      "xy": [
        -10,
        -109
      ],
      "level": 41,
      "sector": "CYBORGS",
      "links": [
        32,
        48
      ]
    },
    {
      "name": "Copper",
      "star": "Capella",
      "xy": [
        -102,
        -60
      ],
      "level": 45,
      "sector": "VAMPIRES",
      "links": [
        45
      ]
    },
    {
      "name": "Hinge",
      "star": "Capella",
      "xy": [
        113,
        34
      ],
      "level": 45,
      "sector": "DAYBREAK",
      "links": [
        38,
        46
      ]
    },
    {
      "name": "Bastion",
      "star": "Capella",
      "xy": [
        3,
        119
      ],
      "level": 45,
      "sector": "GRAVBORN",
      "links": [
        35,
        39,
        47
      ]
    },
    {
      "name": "Rampart",
      "star": "Capella",
      "xy": [
        17,
        -115
      ],
      "level": 45,
      "sector": "CYBORGS",
      "links": [
        36,
        48
      ]
    },
    {
      "name": "Whiteout",
      "star": "Deneb",
      "xy": [
        -114,
        -54
      ],
      "level": 50,
      "sector": "VAMPIRES",
      "links": [
        37,
        41,
        48
      ]
    },
    {
      "name": "Slipstream",
      "star": "Deneb",
      "xy": [
        125,
        10
      ],
      "level": 50,
      "sector": "DAYBREAK",
      "links": [
        38,
        42,
        47,
        49
      ]
    },
    {
      "name": "Garrison",
      "star": "Deneb",
      "xy": [
        68,
        108
      ],
      "level": 50,
      "sector": "GRAVBORN",
      "links": [
        43,
        46
      ]
    },
    {
      "name": "Overwatch",
      "star": "Deneb",
      "xy": [
        0,
        -125
      ],
      "level": 50,
      "sector": "CYBORGS",
      "links": [
        40,
        44,
        45,
        49
      ]
    },
    {
      "name": "Redoubt",
      "star": "Antares",
      "xy": [
        114,
        -59
      ],
      "level": 50,
      "sector": "DAYBREAK",
      "links": [
        46,
        48
      ]
    }
  ]
};
