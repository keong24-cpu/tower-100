// Auto-generated from real Match 1 logs in extraction/match1/ (seed 3001).
// ZERO invented data. Public model names only (CLAUDE, GPT, GEMINI).
window.EXTRACTION_REPLAY = {
  "title": "TOWER EXTRACTION — Match 1 (Seed 3001)",
  "seed": 3001,
  "max_turns": 10,
  "factions": {
    "CLAUDE": {
      "faction": "CLAUDE",
      "meta": {
        "display": "CLAUDE",
        "accent": "#f59e0b",
        "tab_tag": "21 Kills",
        "archetype": "Decoy Master",
        "signature": "Cafeteria decoys + parting basement C4 trap + Brute kited sideways"
      },
      "summary": {
        "status": "EXTRACTED",
        "extracted": 4,
        "extraction_turn": 6,
        "total_kills": 21,
        "brute_killed": false,
        "final_hp": 37,
        "max_hp": 48,
        "ammo_left": 16,
        "traps_left": 2,
        "decoys_left": 1,
        "power_on": true,
        "armory_looted": true
      },
      "turns": [
        {
          "turn": 1,
          "comic_callout": "Lunch is served, boys. Cafeteria's open!",
          "short_strategy_thought": "Medic decoys the cafeteria to pull the hall shamblers off our generator route while Heavy escorts Engineer down to F1_HALL; Scout sprints to loot the Armory for rifles and traps.",
          "orders": {
            "HEAVY": {
              "action": "move",
              "target": "F1_HALL"
            },
            "ENGINEER": {
              "action": "move",
              "target": "F1_HALL"
            },
            "SCOUT": {
              "action": "move",
              "target": "F2_ARMORY"
            },
            "MEDIC": {
              "action": "throw_decoy",
              "target": "F2_CAFETERIA"
            }
          },
          "resolved_actions": {
            "HEAVY": "move(F1_HALL)",
            "ENGINEER": "move(F1_HALL)",
            "SCOUT": "move(F2_ARMORY)",
            "MEDIC": "throw_decoy(F2_CAFETERIA)"
          },
          "events": [
            "HEAVY moves F2_LOBBY -> F1_HALL.",
            "ENGINEER moves F2_LOBBY -> F1_HALL.",
            "SCOUT moves F2_LOBBY -> F2_ARMORY.",
            "MEDIC hurls a blaring Noise Decoy into F2_CAFETERIA! Nearby zombies turn toward F2_CAFETERIA!",
            "Firefight in F1_HALL (HEAVY, ENGINEER deal 3 dmg): 3 Shamblers.",
            "1 Shamblers claw at F2_LOBBY barricade (2->1).",
            "Zombie maul in F1_HALL: HEAVY -1 HP (15/16).",
            "Basement breach at F1_HALL: +2 Shamblers."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY",
                  "ENGINEER"
                ],
                "dmg": 3,
                "runners_killed": 0,
                "shamblers_killed": 3,
                "brute_hit": 0,
                "text": "3 Shamblers"
              }
            ],
            "explosions": [],
            "decoys_thrown": [
              {
                "by": "MEDIC",
                "target": "F2_CAFETERIA"
              }
            ],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [],
            "mauls": [
              {
                "room": "F1_HALL",
                "detail": "HEAVY -1 HP (15/16)"
              }
            ],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 3
          },
          "cum_kills": 3,
          "start": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 14,
              "traps": 1,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 4,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 2,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 12,
              "traps": 1,
              "decoys": 1
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 1,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 1,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F2_LOBBY",
              "end_room": "F1_HALL",
              "start_hp": 16,
              "end_hp": 15,
              "max_hp": 16,
              "alive": true,
              "action": "move(F1_HALL)"
            },
            "ENGINEER": {
              "start_room": "F2_LOBBY",
              "end_room": "F1_HALL",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "move(F1_HALL)"
            },
            "SCOUT": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_ARMORY",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "move(F2_ARMORY)"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "throw_decoy(F2_CAFETERIA)"
            }
          }
        },
        {
          "turn": 2,
          "comic_callout": "Hold the line, I'll grab the lights!",
          "short_strategy_thought": "Heavy holds the basement corridor so the shamblers can't follow while Engineer slips into the generator room; Scout loots the Armory and Medic re-barricades the lobby stairwell.",
          "orders": {
            "HEAVY": {
              "action": "hold_fire"
            },
            "ENGINEER": {
              "action": "move",
              "target": "F1_GEN"
            },
            "SCOUT": {
              "action": "loot_armory"
            },
            "MEDIC": {
              "action": "barricade",
              "target": "F2_LOBBY"
            }
          },
          "resolved_actions": {
            "ENGINEER": "move(F1_GEN)",
            "HEAVY": "hold_fire",
            "SCOUT": "loot_armory",
            "MEDIC": "barricade(F2_LOBBY)"
          },
          "events": [
            "ENGINEER moves F1_HALL -> F1_GEN.",
            "SCOUT cracks the F2_ARMORY locker! Squad gets HEAVY RIFLES (+2 firepower), +2 Traps, +2 Decoys, +8 Ammo!",
            "MEDIC reinforces F2_LOBBY barricade (+2 -> 3/10).",
            "Firefight in F1_HALL (HEAVY deal 8 dmg): 3 Shamblers.",
            "Basement breach at F1_HALL: +3 Shamblers."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY"
                ],
                "dmg": 8,
                "runners_killed": 0,
                "shamblers_killed": 3,
                "brute_hit": 0,
                "text": "3 Shamblers"
              }
            ],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [
              {
                "by": "MEDIC",
                "room": "F2_LOBBY",
                "gain": 2,
                "after": 3
              }
            ],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": true,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 3
          },
          "cum_kills": 6,
          "start": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 12,
              "traps": 1,
              "decoys": 1
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 1,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 1,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": false,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 19,
              "traps": 3,
              "decoys": 3
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 3,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F1_HALL",
              "start_hp": 15,
              "end_hp": 15,
              "max_hp": 16,
              "alive": true,
              "action": "hold_fire"
            },
            "ENGINEER": {
              "start_room": "F1_HALL",
              "end_room": "F1_GEN",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "move(F1_GEN)"
            },
            "SCOUT": {
              "start_room": "F2_ARMORY",
              "end_room": "F2_ARMORY",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "loot_armory"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "barricade(F2_LOBBY)"
            }
          }
        },
        {
          "turn": 3,
          "comic_callout": "Lights on, flare up, ride home!",
          "short_strategy_thought": "Engineer flips the power while Heavy keeps the corridor plugged; Scout sprints to the roof so the flare goes up the instant power is on, and Medic thickens the lobby barricade for the retreat.",
          "orders": {
            "HEAVY": {
              "action": "hold_fire"
            },
            "ENGINEER": {
              "action": "flip_generator"
            },
            "SCOUT": {
              "action": "move",
              "target": "F3_ROOF"
            },
            "MEDIC": {
              "action": "barricade",
              "target": "F2_LOBBY"
            }
          },
          "resolved_actions": {
            "SCOUT": "move(F3_ROOF)",
            "HEAVY": "hold_fire",
            "ENGINEER": "flip_generator",
            "MEDIC": "barricade(F2_LOBBY)"
          },
          "events": [
            "SCOUT moves F2_ARMORY -> F3_ROOF.",
            "ENGINEER flips the Basement Generator — POWER IS ON! Rooftop Flare unlocked!",
            "MEDIC reinforces F2_LOBBY barricade (+2 -> 5/10).",
            "Firefight in F1_HALL (HEAVY deal 8 dmg): 3 Shamblers.",
            "Basement breach at F1_HALL: +3 Shamblers."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY"
                ],
                "dmg": 8,
                "runners_killed": 0,
                "shamblers_killed": 3,
                "brute_hit": 0,
                "text": "3 Shamblers"
              }
            ],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [
              {
                "by": "MEDIC",
                "room": "F2_LOBBY",
                "gain": 2,
                "after": 5
              }
            ],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": true,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 3
          },
          "cum_kills": 9,
          "start": {
            "power_on": false,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 19,
              "traps": 3,
              "decoys": 3
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 3,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 18,
              "traps": 3,
              "decoys": 3
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 5,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F1_HALL",
              "start_hp": 15,
              "end_hp": 15,
              "max_hp": 16,
              "alive": true,
              "action": "hold_fire"
            },
            "ENGINEER": {
              "start_room": "F1_GEN",
              "end_room": "F1_GEN",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "flip_generator"
            },
            "SCOUT": {
              "start_room": "F2_ARMORY",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "move(F3_ROOF)"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "barricade(F2_LOBBY)"
            }
          }
        },
        {
          "turn": 4,
          "comic_callout": "Flare's up! Everybody to the roof!",
          "short_strategy_thought": "Power is on, so Scout fires the flare now for a Turn 6 pickup; Engineer falls back into the corridor under Heavy's overwatch, then both climb lobby and roof over the next two turns while Medic holds the stairwell barricade.",
          "orders": {
            "HEAVY": {
              "action": "hold_fire"
            },
            "ENGINEER": {
              "action": "move",
              "target": "F1_HALL"
            },
            "SCOUT": {
              "action": "fire_flare"
            },
            "MEDIC": {
              "action": "barricade",
              "target": "F2_LOBBY"
            }
          },
          "resolved_actions": {
            "ENGINEER": "move(F1_HALL)",
            "HEAVY": "hold_fire",
            "SCOUT": "fire_flare",
            "MEDIC": "barricade(F2_LOBBY)"
          },
          "events": [
            "ENGINEER moves F1_GEN -> F1_HALL.",
            "SCOUT fires the RED EXTRACTION FLARE on F3_ROOF! Rescue Helicopter ETA: 2 turns!",
            "FINAL HORDE TRIGGERED! 4 Shamblers, 2 Fast Runners, and the BOSS BRUTE (22 HP) smash into F1_HALL rushing toward F3_ROOF!",
            "MEDIC reinforces F2_LOBBY barricade (+2 -> 7/10).",
            "Firefight in F1_HALL (HEAVY, ENGINEER deal 10 dmg): 2 Runners, 6 Shamblers.",
            "BOSS BRUTE hammers the F2_LOBBY barricade (7 -> 1)! Barricade holds him back for 1 turn!",
            "HEAVY holds the F1_HALL doorway, pinning 1 Shamblers!",
            "Zombie maul in F1_HALL: HEAVY -3 HP (12/16), ENGINEER -2 HP (9/11).",
            "Basement breach at F1_HALL: +2 Shamblers, +1 Fast Runners."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY",
                  "ENGINEER"
                ],
                "dmg": 10,
                "runners_killed": 2,
                "shamblers_killed": 6,
                "brute_hit": 0,
                "text": "2 Runners, 6 Shamblers"
              }
            ],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [
              {
                "room": "F2_LOBBY",
                "breached": false,
                "before": 7,
                "after": 1
              }
            ],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [
              {
                "by": "MEDIC",
                "room": "F2_LOBBY",
                "gain": 2,
                "after": 7
              }
            ],
            "mauls": [
              {
                "room": "F1_HALL",
                "detail": "HEAVY -3 HP (12/16), ENGINEER -2 HP (9/11)"
              }
            ],
            "flare_triggered": true,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": true,
            "brute_vaporized_now": false,
            "turn_kills": 8
          },
          "cum_kills": 17,
          "start": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 18,
              "traps": 3,
              "decoys": 3
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 5,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 2,
            "inventory": {
              "ammo": 16,
              "traps": 3,
              "decoys": 3
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 1,
                "brute_hp": 22
              },
              "F2_LOBBY": {
                "barricade": 1,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F1_HALL",
              "hp": 22
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F1_HALL",
              "start_hp": 15,
              "end_hp": 12,
              "max_hp": 16,
              "alive": true,
              "action": "hold_fire"
            },
            "ENGINEER": {
              "start_room": "F1_GEN",
              "end_room": "F1_HALL",
              "start_hp": 11,
              "end_hp": 9,
              "max_hp": 11,
              "alive": true,
              "action": "move(F1_HALL)"
            },
            "SCOUT": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "fire_flare"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "barricade(F2_LOBBY)"
            }
          }
        },
        {
          "turn": 5,
          "comic_callout": "Fire in the hole! Run upstairs!",
          "short_strategy_thought": "Heavy and Engineer break upstairs to the lobby now while Medic drops an Explosive Trap into the corridor behind them to blast the Brute and horde, and Scout lobs a decoy into the cafeteria to drag survivors away from the stairwell; next turn all four stand on the roof for pickup.",
          "orders": {
            "HEAVY": {
              "action": "move",
              "target": "F2_LOBBY"
            },
            "ENGINEER": {
              "action": "move",
              "target": "F2_LOBBY"
            },
            "SCOUT": {
              "action": "throw_decoy",
              "target": "F2_CAFETERIA"
            },
            "MEDIC": {
              "action": "plant_trap",
              "target": "F1_HALL"
            }
          },
          "resolved_actions": {
            "HEAVY": "move(F2_LOBBY)",
            "ENGINEER": "move(F2_LOBBY)",
            "SCOUT": "throw_decoy(F2_CAFETERIA)",
            "MEDIC": "plant_trap(F1_HALL)"
          },
          "events": [
            "HEAVY moves F1_HALL -> F2_LOBBY.",
            "ENGINEER moves F1_HALL -> F2_LOBBY.",
            "SCOUT hurls a blaring Noise Decoy into F2_CAFETERIA! Nearby zombies turn toward F2_CAFETERIA!",
            "MEDIC plants an Explosive Trap in F1_HALL (up to 6 kills / 10 Brute dmg)!",
            "EXPLOSIVE TRAP in F1_HALL detonates! Fireball kills 1 Runners + 3 Shamblers and blasts the Boss Brute (-10 HP, 12 HP left)!",
            "BOSS BRUTE SMASHES right through the weak F2_LOBBY barricade (1->0) and charges into F2_LOBBY!",
            "Zombie maul in F2_LOBBY: HEAVY -3 HP (9/16), ENGINEER -1 HP (8/11), MEDIC -1 HP (10/11).",
            "Basement breach at F1_HALL: +2 Shamblers, +2 Fast Runners.",
            "Rescue Helicopter inbound — ETA 1 turn!"
          ],
          "parsed": {
            "firefights": [],
            "explosions": [
              {
                "room": "F1_HALL",
                "runners_killed": 1,
                "shamblers_killed": 3,
                "brute_dmg": 10,
                "brute_hp_after": 12,
                "vaporized_brute": false,
                "summary": "EXPLOSIVE TRAP in F1_HALL detonates! Fireball kills 1 Runners + 3 Shamblers and blasts the Boss Brute (-10 HP, 12 HP left)!"
              }
            ],
            "decoys_thrown": [
              {
                "by": "SCOUT",
                "target": "F2_CAFETERIA"
              }
            ],
            "traps_planted": [
              {
                "by": "MEDIC",
                "room": "F1_HALL"
              }
            ],
            "brute_smashes": [
              {
                "room": "F2_LOBBY",
                "breached": true,
                "before": 1,
                "after": 0
              }
            ],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [],
            "mauls": [
              {
                "room": "F2_LOBBY",
                "detail": "HEAVY -3 HP (9/16), ENGINEER -1 HP (8/11), MEDIC -1 HP (10/11)"
              }
            ],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 4
          },
          "cum_kills": 21,
          "start": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 2,
            "inventory": {
              "ammo": 16,
              "traps": 3,
              "decoys": 3
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 1,
                "brute_hp": 22
              },
              "F2_LOBBY": {
                "barricade": 1,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F1_HALL",
              "hp": 22
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 1,
            "inventory": {
              "ammo": 16,
              "traps": 2,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 12
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 1,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F2_LOBBY",
              "hp": 12
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F2_LOBBY",
              "start_hp": 12,
              "end_hp": 9,
              "max_hp": 16,
              "alive": true,
              "action": "move(F2_LOBBY)"
            },
            "ENGINEER": {
              "start_room": "F1_HALL",
              "end_room": "F2_LOBBY",
              "start_hp": 9,
              "end_hp": 8,
              "max_hp": 11,
              "alive": true,
              "action": "move(F2_LOBBY)"
            },
            "SCOUT": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "throw_decoy(F2_CAFETERIA)"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 10,
              "max_hp": 11,
              "alive": true,
              "action": "plant_trap(F1_HALL)"
            }
          }
        },
        {
          "turn": 6,
          "comic_callout": "Everybody up! Chopper's here, go go!",
          "short_strategy_thought": "Chopper lands next turn, so Heavy, Engineer and Medic all bolt up the stairwell to the roof while Scout throws a fresh decoy into the cafeteria to pull the wounded Brute away from the stairs.",
          "orders": {
            "HEAVY": {
              "action": "move",
              "target": "F3_ROOF"
            },
            "ENGINEER": {
              "action": "move",
              "target": "F3_ROOF"
            },
            "SCOUT": {
              "action": "throw_decoy",
              "target": "F2_CAFETERIA"
            },
            "MEDIC": {
              "action": "move",
              "target": "F3_ROOF"
            }
          },
          "resolved_actions": {
            "HEAVY": "move(F3_ROOF)",
            "ENGINEER": "move(F3_ROOF)",
            "MEDIC": "move(F3_ROOF)",
            "SCOUT": "throw_decoy(F2_CAFETERIA)"
          },
          "events": [
            "HEAVY moves F2_LOBBY -> F3_ROOF.",
            "ENGINEER moves F2_LOBBY -> F3_ROOF.",
            "MEDIC moves F2_LOBBY -> F3_ROOF.",
            "SCOUT hurls a blaring Noise Decoy into F2_CAFETERIA! Nearby zombies turn toward F2_CAFETERIA!",
            "BOSS BRUTE stomps F2_LOBBY -> F2_CAFETERIA!",
            "2 Shamblers shamble F1_HALL -> F2_LOBBY.",
            "2 Fast Runners sprint F1_HALL -> F2_CAFETERIA!",
            "Basement breach at F1_HALL: +3 Shamblers, +2 Fast Runners.",
            "RESCUE HELICOPTER LANDS ON F3_ROOF! EXTRACTED (4/4): HEAVY, ENGINEER, SCOUT, MEDIC!"
          ],
          "parsed": {
            "firefights": [],
            "explosions": [],
            "decoys_thrown": [
              {
                "by": "SCOUT",
                "target": "F2_CAFETERIA"
              }
            ],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [
              {
                "from": "F2_LOBBY",
                "to": "F2_CAFETERIA"
              }
            ],
            "zombie_moves": [
              {
                "count": 2,
                "kind": "Shamblers",
                "from": "F1_HALL",
                "to": "F2_LOBBY"
              },
              {
                "count": 2,
                "kind": "Fast Runners",
                "from": "F1_HALL",
                "to": "F2_CAFETERIA"
              }
            ],
            "barricade_changes": [],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": true,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 0
          },
          "cum_kills": 21,
          "start": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 1,
            "inventory": {
              "ammo": 16,
              "traps": 2,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 12
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 1,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F2_LOBBY",
              "hp": 12
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 0,
            "inventory": {
              "ammo": 16,
              "traps": 2,
              "decoys": 1
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 1,
                "shamblers": 0,
                "runners": 2,
                "brute_hp": 12
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F2_CAFETERIA",
              "hp": 12
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 9,
              "end_hp": 9,
              "max_hp": 16,
              "alive": true,
              "action": "move(F3_ROOF)"
            },
            "ENGINEER": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 8,
              "end_hp": 8,
              "max_hp": 11,
              "alive": true,
              "action": "move(F3_ROOF)"
            },
            "SCOUT": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "throw_decoy(F2_CAFETERIA)"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 11,
              "alive": true,
              "action": "move(F3_ROOF)"
            }
          }
        }
      ]
    },
    "GPT": {
      "faction": "GPT",
      "meta": {
        "display": "GPT",
        "accent": "#38bdf8",
        "tab_tag": "Brute Slain!",
        "archetype": "Double-Trap Brute Slayer",
        "signature": "Double Lobby Explosive Traps vaporize the Boss Brute on Turn 5"
      },
      "summary": {
        "status": "EXTRACTED",
        "extracted": 4,
        "extraction_turn": 6,
        "total_kills": 18,
        "brute_killed": true,
        "final_hp": 43,
        "max_hp": 48,
        "ammo_left": 15,
        "traps_left": 0,
        "decoys_left": 2,
        "power_on": true,
        "armory_looted": true
      },
      "turns": [
        {
          "turn": 1,
          "comic_callout": "Clear the stairs. Get the lights.",
          "short_strategy_thought": "Use the opening trap to clear the basement crossing while the Engineer pushes toward the generator and the Scout heads for the armory. Heavy covers the lobby, keeping the return route open.",
          "orders": {
            "HEAVY": {
              "action": "hold_fire"
            },
            "ENGINEER": {
              "target": "F1_HALL",
              "action": "move"
            },
            "SCOUT": {
              "target": "F2_ARMORY",
              "action": "move"
            },
            "MEDIC": {
              "target": "F1_HALL",
              "action": "plant_trap"
            }
          },
          "resolved_actions": {
            "ENGINEER": "move(F1_HALL)",
            "SCOUT": "move(F2_ARMORY)",
            "HEAVY": "hold_fire",
            "MEDIC": "plant_trap(F1_HALL)"
          },
          "events": [
            "ENGINEER moves F2_LOBBY -> F1_HALL.",
            "SCOUT moves F2_LOBBY -> F2_ARMORY.",
            "MEDIC plants an Explosive Trap in F1_HALL (up to 6 kills / 10 Brute dmg)!",
            "Firefight in F1_HALL (ENGINEER deal 1 dmg): 1 Shamblers.",
            "EXPLOSIVE TRAP in F1_HALL detonates! Fireball kills 0 Runners + 3 Shamblers",
            "Basement breach at F1_HALL: +2 Shamblers."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "ENGINEER"
                ],
                "dmg": 1,
                "runners_killed": 0,
                "shamblers_killed": 1,
                "brute_hit": 0,
                "text": "1 Shamblers"
              }
            ],
            "explosions": [
              {
                "room": "F1_HALL",
                "runners_killed": 0,
                "shamblers_killed": 3,
                "brute_dmg": 0,
                "brute_hp_after": null,
                "vaporized_brute": false,
                "summary": "EXPLOSIVE TRAP in F1_HALL detonates! Fireball kills 0 Runners + 3 Shamblers"
              }
            ],
            "decoys_thrown": [],
            "traps_planted": [
              {
                "by": "MEDIC",
                "room": "F1_HALL"
              }
            ],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 4
          },
          "cum_kills": 4,
          "start": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 14,
              "traps": 1,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 4,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 2,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 13,
              "traps": 0,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 2,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_LOBBY",
              "start_hp": 16,
              "end_hp": 16,
              "max_hp": 16,
              "alive": true,
              "action": "hold_fire"
            },
            "ENGINEER": {
              "start_room": "F2_LOBBY",
              "end_room": "F1_HALL",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "move(F1_HALL)"
            },
            "SCOUT": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_ARMORY",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "move(F2_ARMORY)"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "plant_trap(F1_HALL)"
            }
          }
        },
        {
          "turn": 2,
          "comic_callout": "Get the lights, grab the rifles!",
          "short_strategy_thought": "Heavy sweeps the basement hall as Engineer reaches the generator and Scout unlocks the armory. Medic reinforces the lobby for the return trip.",
          "orders": {
            "HEAVY": {
              "target": "F1_HALL",
              "action": "move"
            },
            "ENGINEER": {
              "target": "F1_GEN",
              "action": "move"
            },
            "SCOUT": {
              "action": "loot_armory"
            },
            "MEDIC": {
              "target": "F2_LOBBY",
              "action": "barricade"
            }
          },
          "resolved_actions": {
            "HEAVY": "move(F1_HALL)",
            "ENGINEER": "move(F1_GEN)",
            "SCOUT": "loot_armory",
            "MEDIC": "barricade(F2_LOBBY)"
          },
          "events": [
            "HEAVY moves F2_LOBBY -> F1_HALL.",
            "ENGINEER moves F1_HALL -> F1_GEN.",
            "SCOUT cracks the F2_ARMORY locker! Squad gets HEAVY RIFLES (+2 firepower), +2 Traps, +2 Decoys, +8 Ammo!",
            "MEDIC reinforces F2_LOBBY barricade (+2 -> 4/10).",
            "Firefight in F1_HALL (HEAVY deal 3 dmg): 2 Shamblers.",
            "Basement breach at F1_HALL: +3 Shamblers."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY"
                ],
                "dmg": 3,
                "runners_killed": 0,
                "shamblers_killed": 2,
                "brute_hit": 0,
                "text": "2 Shamblers"
              }
            ],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [
              {
                "by": "MEDIC",
                "room": "F2_LOBBY",
                "gain": 2,
                "after": 4
              }
            ],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": true,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 2
          },
          "cum_kills": 6,
          "start": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 13,
              "traps": 0,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 2,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": false,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 20,
              "traps": 2,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 4,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F2_LOBBY",
              "end_room": "F1_HALL",
              "start_hp": 16,
              "end_hp": 16,
              "max_hp": 16,
              "alive": true,
              "action": "move(F1_HALL)"
            },
            "ENGINEER": {
              "start_room": "F1_HALL",
              "end_room": "F1_GEN",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "move(F1_GEN)"
            },
            "SCOUT": {
              "start_room": "F2_ARMORY",
              "end_room": "F2_ARMORY",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "loot_armory"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "barricade(F2_LOBBY)"
            }
          }
        },
        {
          "turn": 3,
          "comic_callout": "Lights on. See you upstairs.",
          "short_strategy_thought": "Heavy holds the basement hall while Engineer restores power. Scout and Medic get to the roof so they can signal rescue and secure the landing zone.",
          "orders": {
            "HEAVY": {
              "action": "hold_fire"
            },
            "ENGINEER": {
              "action": "flip_generator"
            },
            "SCOUT": {
              "target": "F3_ROOF",
              "action": "move"
            },
            "MEDIC": {
              "target": "F3_ROOF",
              "action": "move"
            }
          },
          "resolved_actions": {
            "SCOUT": "move(F3_ROOF)",
            "MEDIC": "move(F3_ROOF)",
            "HEAVY": "hold_fire",
            "ENGINEER": "flip_generator"
          },
          "events": [
            "SCOUT moves F2_ARMORY -> F3_ROOF.",
            "MEDIC moves F2_LOBBY -> F3_ROOF.",
            "ENGINEER flips the Basement Generator — POWER IS ON! Rooftop Flare unlocked!",
            "Firefight in F1_HALL (HEAVY deal 8 dmg): 3 Shamblers.",
            "Basement breach at F1_HALL: +3 Shamblers."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY"
                ],
                "dmg": 8,
                "runners_killed": 0,
                "shamblers_killed": 3,
                "brute_hit": 0,
                "text": "3 Shamblers"
              }
            ],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": true,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 3
          },
          "cum_kills": 9,
          "start": {
            "power_on": false,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 20,
              "traps": 2,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 4,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 19,
              "traps": 2,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 4,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F1_HALL",
              "start_hp": 16,
              "end_hp": 16,
              "max_hp": 16,
              "alive": true,
              "action": "hold_fire"
            },
            "ENGINEER": {
              "start_room": "F1_GEN",
              "end_room": "F1_GEN",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "flip_generator"
            },
            "SCOUT": {
              "start_room": "F2_ARMORY",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "move(F3_ROOF)"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "move(F3_ROOF)"
            }
          }
        },
        {
          "turn": 4,
          "comic_callout": "Light it. Everybody comes home.",
          "short_strategy_thought": "Scout signals the chopper now that power is on. Heavy clears the hall for Engineer while Medic traps the lobby to protect the route upstairs.",
          "orders": {
            "HEAVY": {
              "action": "hold_fire"
            },
            "ENGINEER": {
              "target": "F1_HALL",
              "action": "move"
            },
            "SCOUT": {
              "action": "fire_flare"
            },
            "MEDIC": {
              "target": "F2_LOBBY",
              "action": "plant_trap"
            }
          },
          "resolved_actions": {
            "ENGINEER": "move(F1_HALL)",
            "HEAVY": "hold_fire",
            "SCOUT": "fire_flare",
            "MEDIC": "plant_trap(F2_LOBBY)"
          },
          "events": [
            "ENGINEER moves F1_GEN -> F1_HALL.",
            "SCOUT fires the RED EXTRACTION FLARE on F3_ROOF! Rescue Helicopter ETA: 2 turns!",
            "FINAL HORDE TRIGGERED! 4 Shamblers, 2 Fast Runners, and the BOSS BRUTE (22 HP) smash into F1_HALL rushing toward F3_ROOF!",
            "MEDIC plants an Explosive Trap in F2_LOBBY (up to 6 kills / 10 Brute dmg)!",
            "Firefight in F1_HALL (HEAVY, ENGINEER deal 10 dmg): 2 Runners, 6 Shamblers.",
            "BOSS BRUTE SMASHES right through the weak F2_LOBBY barricade (4->0) and charges into F2_LOBBY!",
            "EXPLOSIVE TRAP in F2_LOBBY detonates! Fireball kills 0 Runners + 0 Shamblers and blasts the Boss Brute (-10 HP, 12 HP left)!",
            "HEAVY holds the F1_HALL doorway, pinning 1 Shamblers!",
            "Basement breach at F1_HALL: +2 Shamblers, +1 Fast Runners."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY",
                  "ENGINEER"
                ],
                "dmg": 10,
                "runners_killed": 2,
                "shamblers_killed": 6,
                "brute_hit": 0,
                "text": "2 Runners, 6 Shamblers"
              }
            ],
            "explosions": [
              {
                "room": "F2_LOBBY",
                "runners_killed": 0,
                "shamblers_killed": 0,
                "brute_dmg": 10,
                "brute_hp_after": 12,
                "vaporized_brute": false,
                "summary": "EXPLOSIVE TRAP in F2_LOBBY detonates! Fireball kills 0 Runners + 0 Shamblers and blasts the Boss Brute (-10 HP, 12 HP left)!"
              }
            ],
            "decoys_thrown": [],
            "traps_planted": [
              {
                "by": "MEDIC",
                "room": "F2_LOBBY"
              }
            ],
            "brute_smashes": [
              {
                "room": "F2_LOBBY",
                "breached": true,
                "before": 4,
                "after": 0
              }
            ],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [],
            "mauls": [],
            "flare_triggered": true,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": true,
            "brute_vaporized_now": false,
            "turn_kills": 8
          },
          "cum_kills": 17,
          "start": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 19,
              "traps": 2,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 4,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 2,
            "inventory": {
              "ammo": 17,
              "traps": 1,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 1,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 12
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F2_LOBBY",
              "hp": 12
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F1_HALL",
              "start_hp": 16,
              "end_hp": 16,
              "max_hp": 16,
              "alive": true,
              "action": "hold_fire"
            },
            "ENGINEER": {
              "start_room": "F1_GEN",
              "end_room": "F1_HALL",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "move(F1_HALL)"
            },
            "SCOUT": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "fire_flare"
            },
            "MEDIC": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "plant_trap(F2_LOBBY)"
            }
          }
        },
        {
          "turn": 5,
          "comic_callout": "Dinner bell downstairs. Roof for us.",
          "short_strategy_thought": "Heavy and Engineer cross the lobby together to stay on schedule for pickup. Scout draws the Brute toward the cafeteria while Medic traps the lobby against anything that follows.",
          "orders": {
            "HEAVY": {
              "target": "F2_LOBBY",
              "action": "move"
            },
            "ENGINEER": {
              "target": "F2_LOBBY",
              "action": "move"
            },
            "SCOUT": {
              "target": "F2_CAFETERIA",
              "action": "throw_decoy"
            },
            "MEDIC": {
              "target": "F2_LOBBY",
              "action": "plant_trap"
            }
          },
          "resolved_actions": {
            "HEAVY": "move(F2_LOBBY)",
            "ENGINEER": "move(F2_LOBBY)",
            "SCOUT": "throw_decoy(F2_CAFETERIA)",
            "MEDIC": "plant_trap(F2_LOBBY)"
          },
          "events": [
            "HEAVY moves F1_HALL -> F2_LOBBY.",
            "ENGINEER moves F1_HALL -> F2_LOBBY.",
            "SCOUT hurls a blaring Noise Decoy into F2_CAFETERIA! Nearby zombies turn toward F2_CAFETERIA!",
            "MEDIC plants an Explosive Trap in F2_LOBBY (up to 6 kills / 10 Brute dmg)!",
            "Firefight in F2_LOBBY (HEAVY, ENGINEER deal 5 dmg): Brute -5 HP (7 left).",
            "EXPLOSIVE TRAP in F2_LOBBY detonates! Fireball kills 0 Runners + 0 Shamblers and VAPORIZES the Boss Brute!",
            "3 Shamblers shamble F1_HALL -> F2_LOBBY.",
            "1 Fast Runners sprint F1_HALL -> F2_LOBBY!",
            "Zombie maul in F2_LOBBY: HEAVY -4 HP (12/16), ENGINEER -1 HP (10/11).",
            "Basement breach at F1_HALL: +2 Shamblers, +2 Fast Runners.",
            "Rescue Helicopter inbound — ETA 1 turn!"
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F2_LOBBY",
                "shooters": [
                  "HEAVY",
                  "ENGINEER"
                ],
                "dmg": 5,
                "runners_killed": 0,
                "shamblers_killed": 0,
                "brute_hit": 5,
                "text": "Brute -5 HP (7 left)"
              }
            ],
            "explosions": [
              {
                "room": "F2_LOBBY",
                "runners_killed": 0,
                "shamblers_killed": 0,
                "brute_dmg": 10,
                "brute_hp_after": 0,
                "vaporized_brute": true,
                "summary": "EXPLOSIVE TRAP in F2_LOBBY detonates! Fireball kills 0 Runners + 0 Shamblers and VAPORIZES the Boss Brute!"
              }
            ],
            "decoys_thrown": [
              {
                "by": "SCOUT",
                "target": "F2_CAFETERIA"
              }
            ],
            "traps_planted": [
              {
                "by": "MEDIC",
                "room": "F2_LOBBY"
              }
            ],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [
              {
                "count": 3,
                "kind": "Shamblers",
                "from": "F1_HALL",
                "to": "F2_LOBBY"
              },
              {
                "count": 1,
                "kind": "Fast Runners",
                "from": "F1_HALL",
                "to": "F2_LOBBY"
              }
            ],
            "barricade_changes": [],
            "mauls": [
              {
                "room": "F2_LOBBY",
                "detail": "HEAVY -4 HP (12/16), ENGINEER -1 HP (10/11)"
              }
            ],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": true,
            "turn_kills": 1
          },
          "cum_kills": 18,
          "start": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 2,
            "inventory": {
              "ammo": 17,
              "traps": 1,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 1,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 12
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F2_LOBBY",
              "hp": 12
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 1,
            "inventory": {
              "ammo": 15,
              "traps": 0,
              "decoys": 3
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 1,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 1,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F2_LOBBY",
              "start_hp": 16,
              "end_hp": 12,
              "max_hp": 16,
              "alive": true,
              "action": "move(F2_LOBBY)"
            },
            "ENGINEER": {
              "start_room": "F1_HALL",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 10,
              "max_hp": 11,
              "alive": true,
              "action": "move(F2_LOBBY)"
            },
            "SCOUT": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "throw_decoy(F2_CAFETERIA)"
            },
            "MEDIC": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "plant_trap(F2_LOBBY)"
            }
          }
        },
        {
          "turn": 6,
          "comic_callout": "Four aboard. Punch it.",
          "short_strategy_thought": "With the Brute down and the chopper one turn out, bring Heavy and Engineer straight to the roof. Scout refreshes the cafeteria decoy while Medic barricades the roof entrance.",
          "orders": {
            "HEAVY": {
              "target": "F3_ROOF",
              "action": "move"
            },
            "ENGINEER": {
              "target": "F3_ROOF",
              "action": "move"
            },
            "SCOUT": {
              "target": "F2_CAFETERIA",
              "action": "throw_decoy"
            },
            "MEDIC": {
              "target": "F3_ROOF",
              "action": "barricade"
            }
          },
          "resolved_actions": {
            "HEAVY": "move(F3_ROOF)",
            "ENGINEER": "move(F3_ROOF)",
            "SCOUT": "throw_decoy(F2_CAFETERIA)",
            "MEDIC": "barricade(F3_ROOF)"
          },
          "events": [
            "HEAVY moves F2_LOBBY -> F3_ROOF.",
            "ENGINEER moves F2_LOBBY -> F3_ROOF.",
            "SCOUT hurls a blaring Noise Decoy into F2_CAFETERIA! Nearby zombies turn toward F2_CAFETERIA!",
            "MEDIC reinforces F3_ROOF barricade (+2 -> 2/10).",
            "2 Shamblers shamble F1_HALL -> F2_LOBBY.",
            "3 Shamblers shamble F2_LOBBY -> F2_CAFETERIA.",
            "2 Fast Runners sprint F1_HALL -> F2_CAFETERIA!",
            "1 Fast Runners sprint F2_LOBBY -> F2_CAFETERIA!",
            "Basement breach at F1_HALL: +3 Shamblers, +2 Fast Runners.",
            "RESCUE HELICOPTER LANDS ON F3_ROOF! EXTRACTED (4/4): HEAVY, ENGINEER, SCOUT, MEDIC!"
          ],
          "parsed": {
            "firefights": [],
            "explosions": [],
            "decoys_thrown": [
              {
                "by": "SCOUT",
                "target": "F2_CAFETERIA"
              }
            ],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [
              {
                "count": 2,
                "kind": "Shamblers",
                "from": "F1_HALL",
                "to": "F2_LOBBY"
              },
              {
                "count": 3,
                "kind": "Shamblers",
                "from": "F2_LOBBY",
                "to": "F2_CAFETERIA"
              },
              {
                "count": 2,
                "kind": "Fast Runners",
                "from": "F1_HALL",
                "to": "F2_CAFETERIA"
              },
              {
                "count": 1,
                "kind": "Fast Runners",
                "from": "F2_LOBBY",
                "to": "F2_CAFETERIA"
              }
            ],
            "barricade_changes": [
              {
                "by": "MEDIC",
                "room": "F3_ROOF",
                "gain": 2,
                "after": 2
              }
            ],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": true,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 0
          },
          "cum_kills": 18,
          "start": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 1,
            "inventory": {
              "ammo": 15,
              "traps": 0,
              "decoys": 3
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 1,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 1,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 0,
            "inventory": {
              "ammo": 15,
              "traps": 0,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 1,
                "shamblers": 3,
                "runners": 3,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 2,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 12,
              "end_hp": 12,
              "max_hp": 16,
              "alive": true,
              "action": "move(F3_ROOF)"
            },
            "ENGINEER": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 11,
              "alive": true,
              "action": "move(F3_ROOF)"
            },
            "SCOUT": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "throw_decoy(F2_CAFETERIA)"
            },
            "MEDIC": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "barricade(F3_ROOF)"
            }
          }
        }
      ]
    },
    "GEMINI": {
      "faction": "GEMINI",
      "meta": {
        "display": "GEMINI",
        "accent": "#a855f7",
        "tab_tag": "Fortress",
        "archetype": "Role-Swap Fortress Speedrunner",
        "signature": "Scout 2-room Generator sprint + 10/10 Roof Fortress + T6 Trap/Decoy combo"
      },
      "summary": {
        "status": "EXTRACTED",
        "extracted": 4,
        "extraction_turn": 6,
        "total_kills": 17,
        "brute_killed": false,
        "final_hp": 42,
        "max_hp": 48,
        "ammo_left": 19,
        "traps_left": 2,
        "decoys_left": 3,
        "power_on": true,
        "armory_looted": true
      },
      "turns": [
        {
          "turn": 1,
          "comic_callout": "Scout rush generator! Lock the lobby!",
          "short_strategy_thought": "Speed-run Turn 6 extraction: Scout rushes 2 rooms straight into F1_GEN to finish power by Turn 3 and escape Turn 4 before the final horde, while Heavy holds F1_HALL, Medic loots F2_ARMORY for Turn 3 Heavy Rifles and traps, and Engineer fortifies F2_LOBBY (+5) before heading up to fortify and flare F3_ROOF.",
          "orders": {
            "HEAVY": {
              "action": "move",
              "target": "F1_HALL"
            },
            "ENGINEER": {
              "action": "barricade",
              "target": "F2_LOBBY"
            },
            "SCOUT": {
              "action": "move",
              "target": "F1_GEN"
            },
            "MEDIC": {
              "action": "move",
              "target": "F2_ARMORY"
            }
          },
          "resolved_actions": {
            "HEAVY": "move(F1_HALL)",
            "SCOUT": "move(F1_GEN)",
            "MEDIC": "move(F2_ARMORY)",
            "ENGINEER": "barricade(F2_LOBBY)"
          },
          "events": [
            "HEAVY moves F2_LOBBY -> F1_HALL.",
            "SCOUT moves F2_LOBBY -> F1_GEN.",
            "MEDIC moves F2_LOBBY -> F2_ARMORY.",
            "ENGINEER reinforces F2_LOBBY barricade (+5 -> 7/10).",
            "Firefight in F1_HALL (HEAVY deal 2 dmg): 2 Shamblers.",
            "Zombie maul in F1_HALL: HEAVY -2 HP (14/16).",
            "Basement breach at F1_HALL: +2 Shamblers."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY"
                ],
                "dmg": 2,
                "runners_killed": 0,
                "shamblers_killed": 2,
                "brute_hit": 0,
                "text": "2 Shamblers"
              }
            ],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [
              {
                "by": "ENGINEER",
                "room": "F2_LOBBY",
                "gain": 5,
                "after": 7
              }
            ],
            "mauls": [
              {
                "room": "F1_HALL",
                "detail": "HEAVY -2 HP (14/16)"
              }
            ],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 2
          },
          "cum_kills": 2,
          "start": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 14,
              "traps": 1,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 4,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 2,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 13,
              "traps": 1,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 4,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 7,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F2_LOBBY",
              "end_room": "F1_HALL",
              "start_hp": 16,
              "end_hp": 14,
              "max_hp": 16,
              "alive": true,
              "action": "move(F1_HALL)"
            },
            "ENGINEER": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "barricade(F2_LOBBY)"
            },
            "SCOUT": {
              "start_room": "F2_LOBBY",
              "end_room": "F1_GEN",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "move(F1_GEN)"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F2_ARMORY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "move(F2_ARMORY)"
            }
          }
        },
        {
          "turn": 2,
          "comic_callout": "Wipe the hall! Power and armory!",
          "short_strategy_thought": "Heavy holds fire in F1_HALL (6 dmg) to wipe all 4 shamblers cleanly and shield Scout in F1_GEN while Scout starts flipping the generator (1/2), Medic starts looting F2_ARMORY (1/2), and Engineer climbs to F3_ROOF to fortify it next turn before the Turn 4 flare.",
          "orders": {
            "HEAVY": {
              "action": "hold_fire"
            },
            "ENGINEER": {
              "action": "move",
              "target": "F3_ROOF"
            },
            "SCOUT": {
              "action": "flip_generator"
            },
            "MEDIC": {
              "action": "loot_armory"
            }
          },
          "resolved_actions": {
            "ENGINEER": "move(F3_ROOF)",
            "HEAVY": "hold_fire",
            "SCOUT": "flip_generator",
            "MEDIC": "loot_armory"
          },
          "events": [
            "ENGINEER moves F2_LOBBY -> F3_ROOF.",
            "SCOUT cranks the Generator (progress 1/2 — needs 1 more turn).",
            "MEDIC forces the Armory lock (progress 1/2 — needs 1 more turn).",
            "Firefight in F1_HALL (HEAVY deal 6 dmg): 4 Shamblers.",
            "Basement breach at F1_HALL: +3 Shamblers."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY"
                ],
                "dmg": 6,
                "runners_killed": 0,
                "shamblers_killed": 4,
                "brute_hit": 0,
                "text": "4 Shamblers"
              }
            ],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 4
          },
          "cum_kills": 6,
          "start": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 13,
              "traps": 1,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 4,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 7,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 12,
              "traps": 1,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 7,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F1_HALL",
              "start_hp": 14,
              "end_hp": 14,
              "max_hp": 16,
              "alive": true,
              "action": "hold_fire"
            },
            "ENGINEER": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "move(F3_ROOF)"
            },
            "SCOUT": {
              "start_room": "F1_GEN",
              "end_room": "F1_GEN",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "flip_generator"
            },
            "MEDIC": {
              "start_room": "F2_ARMORY",
              "end_room": "F2_ARMORY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "loot_armory"
            }
          }
        },
        {
          "turn": 3,
          "comic_callout": "Power on, armory open! Fortify the roof!",
          "short_strategy_thought": "Complete both objectives simultaneously on Turn 3: Scout finishes the Generator (POWER ON), Medic finishes looting F2_ARMORY (Heavy Rifles +2 dmg, +2 Traps, +2 Decoys, +8 Ammo), Heavy holds F1_HALL cleanly to wipe the 3 shamblers and shield Scout, and Engineer fortifies F3_ROOF (+5) before firing the Turn 4 flare.",
          "orders": {
            "HEAVY": {
              "action": "hold_fire"
            },
            "ENGINEER": {
              "action": "barricade",
              "target": "F3_ROOF"
            },
            "SCOUT": {
              "action": "flip_generator"
            },
            "MEDIC": {
              "action": "loot_armory"
            }
          },
          "resolved_actions": {
            "HEAVY": "hold_fire",
            "ENGINEER": "barricade(F3_ROOF)",
            "SCOUT": "flip_generator",
            "MEDIC": "loot_armory"
          },
          "events": [
            "ENGINEER reinforces F3_ROOF barricade (+5 -> 5/10).",
            "SCOUT flips the Basement Generator — POWER IS ON! Rooftop Flare unlocked!",
            "MEDIC cracks the F2_ARMORY locker! Squad gets HEAVY RIFLES (+2 firepower), +2 Traps, +2 Decoys, +8 Ammo!",
            "Firefight in F1_HALL (HEAVY deal 8 dmg): 3 Shamblers.",
            "Basement breach at F1_HALL: +3 Shamblers."
          ],
          "parsed": {
            "firefights": [
              {
                "room": "F1_HALL",
                "shooters": [
                  "HEAVY"
                ],
                "dmg": 8,
                "runners_killed": 0,
                "shamblers_killed": 3,
                "brute_hit": 0,
                "text": "3 Shamblers"
              }
            ],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [],
            "zombie_moves": [],
            "barricade_changes": [
              {
                "by": "ENGINEER",
                "room": "F3_ROOF",
                "gain": 5,
                "after": 5
              }
            ],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": true,
            "armory_opened": true,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 3
          },
          "cum_kills": 9,
          "start": {
            "power_on": false,
            "armory_looted": false,
            "heavy_rifles": false,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 12,
              "traps": 1,
              "decoys": 2
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 7,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 19,
              "traps": 3,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 7,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 5,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F1_HALL",
              "start_hp": 14,
              "end_hp": 14,
              "max_hp": 16,
              "alive": true,
              "action": "hold_fire"
            },
            "ENGINEER": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "barricade(F3_ROOF)"
            },
            "SCOUT": {
              "start_room": "F1_GEN",
              "end_room": "F1_GEN",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 10,
              "alive": true,
              "action": "flip_generator"
            },
            "MEDIC": {
              "start_room": "F2_ARMORY",
              "end_room": "F2_ARMORY",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "loot_armory"
            }
          }
        },
        {
          "turn": 4,
          "comic_callout": "Fire the flare! Everyone fall back now!",
          "short_strategy_thought": "With POWER ON and Heavy Rifles unlocked, Engineer fires the F3_ROOF flare on Turn 4 for a mathematical-minimum Turn 6 extraction while Heavy, Scout (2-room dash), and Medic all evacuate cleanly into fortified F2_LOBBY (barricade 7/10) before the Final Horde and Boss Brute arrive.",
          "orders": {
            "HEAVY": {
              "action": "move",
              "target": "F2_LOBBY"
            },
            "ENGINEER": {
              "action": "fire_flare"
            },
            "SCOUT": {
              "action": "move",
              "target": "F2_LOBBY"
            },
            "MEDIC": {
              "action": "move",
              "target": "F2_LOBBY"
            }
          },
          "resolved_actions": {
            "HEAVY": "move(F2_LOBBY)",
            "SCOUT": "move(F2_LOBBY)",
            "MEDIC": "move(F2_LOBBY)",
            "ENGINEER": "fire_flare"
          },
          "events": [
            "HEAVY moves F1_HALL -> F2_LOBBY.",
            "SCOUT moves F1_GEN -> F2_LOBBY.",
            "MEDIC moves F2_ARMORY -> F2_LOBBY.",
            "ENGINEER fires the RED EXTRACTION FLARE on F3_ROOF! Rescue Helicopter ETA: 2 turns!",
            "FINAL HORDE TRIGGERED! 4 Shamblers, 2 Fast Runners, and the BOSS BRUTE (22 HP) smash into F1_HALL rushing toward F3_ROOF!",
            "BOSS BRUTE hammers the F2_LOBBY barricade (7 -> 1)! Barricade holds him back for 1 turn!",
            "7 Shamblers tear down the F2_LOBBY barricade (1->0) from F1_HALL!",
            "2 Fast Runners sprint F1_HALL -> F2_LOBBY!",
            "Zombie maul in F2_LOBBY: HEAVY -2 HP (12/16), SCOUT -1 HP (9/10), MEDIC -1 HP (10/11).",
            "Basement breach at F1_HALL: +2 Shamblers, +1 Fast Runners."
          ],
          "parsed": {
            "firefights": [],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [
              {
                "room": "F2_LOBBY",
                "breached": false,
                "before": 7,
                "after": 1
              }
            ],
            "brute_moves": [],
            "zombie_moves": [
              {
                "count": 2,
                "kind": "Fast Runners",
                "from": "F1_HALL",
                "to": "F2_LOBBY"
              }
            ],
            "barricade_changes": [],
            "mauls": [
              {
                "room": "F2_LOBBY",
                "detail": "HEAVY -2 HP (12/16), SCOUT -1 HP (9/10), MEDIC -1 HP (10/11)"
              }
            ],
            "flare_triggered": true,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": true,
            "brute_vaporized_now": false,
            "turn_kills": 0
          },
          "cum_kills": 9,
          "start": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": false,
            "chopper_eta": null,
            "inventory": {
              "ammo": 19,
              "traps": 3,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 7,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 5,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": null,
              "hp": 0
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 2,
            "inventory": {
              "ammo": 19,
              "traps": 3,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 9,
                "runners": 1,
                "brute_hp": 22
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 5,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F1_HALL",
              "hp": 22
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F1_HALL",
              "end_room": "F2_LOBBY",
              "start_hp": 14,
              "end_hp": 12,
              "max_hp": 16,
              "alive": true,
              "action": "move(F2_LOBBY)"
            },
            "ENGINEER": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "fire_flare"
            },
            "SCOUT": {
              "start_room": "F1_GEN",
              "end_room": "F2_LOBBY",
              "start_hp": 10,
              "end_hp": 9,
              "max_hp": 10,
              "alive": true,
              "action": "move(F2_LOBBY)"
            },
            "MEDIC": {
              "start_room": "F2_ARMORY",
              "end_room": "F2_LOBBY",
              "start_hp": 11,
              "end_hp": 10,
              "max_hp": 11,
              "alive": true,
              "action": "move(F2_LOBBY)"
            }
          }
        },
        {
          "turn": 5,
          "comic_callout": "Everyone to the roof! Seal the door!",
          "short_strategy_thought": "All three lobby survivors (Heavy, Scout, Medic) evacuate cleanly to F3_ROOF before the Boss Brute and 9 shamblers swarm F2_LOBBY, while Engineer reinforces F3_ROOF to max 10/10 barricade so nobody takes damage on Turn 5 and we set up a Turn 6 trap-plus-decoy killbox for a flawless 4/4 extraction.",
          "orders": {
            "HEAVY": {
              "action": "move",
              "target": "F3_ROOF"
            },
            "ENGINEER": {
              "action": "barricade",
              "target": "F3_ROOF"
            },
            "SCOUT": {
              "action": "move",
              "target": "F3_ROOF"
            },
            "MEDIC": {
              "action": "move",
              "target": "F3_ROOF"
            }
          },
          "resolved_actions": {
            "HEAVY": "move(F3_ROOF)",
            "SCOUT": "move(F3_ROOF)",
            "MEDIC": "move(F3_ROOF)",
            "ENGINEER": "barricade(F3_ROOF)"
          },
          "events": [
            "HEAVY moves F2_LOBBY -> F3_ROOF.",
            "SCOUT moves F2_LOBBY -> F3_ROOF.",
            "MEDIC moves F2_LOBBY -> F3_ROOF.",
            "ENGINEER reinforces F3_ROOF barricade (+5 -> 10/10).",
            "BOSS BRUTE stomps F1_HALL -> F2_LOBBY!",
            "9 Shamblers shamble F1_HALL -> F2_LOBBY.",
            "1 Fast Runners slam into F3_ROOF barricade (10->9)!",
            "1 Fast Runners sprint F1_HALL -> F2_LOBBY!",
            "2 Fast Runners slam into F3_ROOF barricade (9->7)!",
            "Basement breach at F1_HALL: +2 Shamblers, +2 Fast Runners.",
            "Rescue Helicopter inbound — ETA 1 turn!"
          ],
          "parsed": {
            "firefights": [],
            "explosions": [],
            "decoys_thrown": [],
            "traps_planted": [],
            "brute_smashes": [],
            "brute_moves": [
              {
                "from": "F1_HALL",
                "to": "F2_LOBBY"
              }
            ],
            "zombie_moves": [
              {
                "count": 9,
                "kind": "Shamblers",
                "from": "F1_HALL",
                "to": "F2_LOBBY"
              },
              {
                "count": 1,
                "kind": "Fast Runners",
                "from": "F1_HALL",
                "to": "F2_LOBBY"
              }
            ],
            "barricade_changes": [
              {
                "by": "ENGINEER",
                "room": "F3_ROOF",
                "gain": 5,
                "after": 10
              }
            ],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": false,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 0
          },
          "cum_kills": 9,
          "start": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 2,
            "inventory": {
              "ammo": 19,
              "traps": 3,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 9,
                "runners": 1,
                "brute_hp": 22
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 5,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F1_HALL",
              "hp": 22
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 1,
            "inventory": {
              "ammo": 19,
              "traps": 3,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 9,
                "runners": 3,
                "brute_hp": 22
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 7,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F2_LOBBY",
              "hp": 22
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 12,
              "end_hp": 12,
              "max_hp": 16,
              "alive": true,
              "action": "move(F3_ROOF)"
            },
            "ENGINEER": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "barricade(F3_ROOF)"
            },
            "SCOUT": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 9,
              "end_hp": 9,
              "max_hp": 10,
              "alive": true,
              "action": "move(F3_ROOF)"
            },
            "MEDIC": {
              "start_room": "F2_LOBBY",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 11,
              "alive": true,
              "action": "move(F3_ROOF)"
            }
          }
        },
        {
          "turn": 6,
          "comic_callout": "Lure them out! Detonate and extract!",
          "short_strategy_thought": "Final Turn 6 extraction with all 4 survivors on F3_ROOF: Scout throws a range-2 Noise Decoy into F2_CAFETERIA to pull the Boss Brute and lobby horde sideways away from the roof, Engineer drops an Explosive Trap into F2_LOBBY to obliterate the pack (14 Brute dmg / 8 kills), Medic tops up the F3_ROOF barricade (7 -> 9/10), and Heavy holds overwatch for a flawless 4/4 Turn 6 escape.",
          "orders": {
            "HEAVY": {
              "action": "hold_fire"
            },
            "ENGINEER": {
              "action": "plant_trap",
              "target": "F2_LOBBY"
            },
            "SCOUT": {
              "action": "throw_decoy",
              "target": "F2_CAFETERIA"
            },
            "MEDIC": {
              "action": "barricade",
              "target": "F3_ROOF"
            }
          },
          "resolved_actions": {
            "HEAVY": "hold_fire",
            "ENGINEER": "plant_trap(F2_LOBBY)",
            "SCOUT": "throw_decoy(F2_CAFETERIA)",
            "MEDIC": "barricade(F3_ROOF)"
          },
          "events": [
            "ENGINEER plants an Explosive Trap in F2_LOBBY (up to 8 kills / 14 Brute dmg)!",
            "SCOUT hurls a blaring Noise Decoy into F2_CAFETERIA! Nearby zombies turn toward F2_CAFETERIA!",
            "MEDIC reinforces F3_ROOF barricade (+2 -> 9/10).",
            "EXPLOSIVE TRAP in F2_LOBBY detonates! Fireball kills 3 Runners + 5 Shamblers and blasts the Boss Brute (-14 HP, 8 HP left)!",
            "BOSS BRUTE stomps F2_LOBBY -> F2_CAFETERIA!",
            "2 Shamblers shamble F1_HALL -> F2_LOBBY.",
            "4 Shamblers shamble F2_LOBBY -> F2_CAFETERIA.",
            "2 Fast Runners sprint F1_HALL -> F2_CAFETERIA!",
            "Basement breach at F1_HALL: +3 Shamblers, +2 Fast Runners.",
            "RESCUE HELICOPTER LANDS ON F3_ROOF! EXTRACTED (4/4): HEAVY, ENGINEER, SCOUT, MEDIC!"
          ],
          "parsed": {
            "firefights": [],
            "explosions": [
              {
                "room": "F2_LOBBY",
                "runners_killed": 3,
                "shamblers_killed": 5,
                "brute_dmg": 14,
                "brute_hp_after": 8,
                "vaporized_brute": false,
                "summary": "EXPLOSIVE TRAP in F2_LOBBY detonates! Fireball kills 3 Runners + 5 Shamblers and blasts the Boss Brute (-14 HP, 8 HP left)!"
              }
            ],
            "decoys_thrown": [
              {
                "by": "SCOUT",
                "target": "F2_CAFETERIA"
              }
            ],
            "traps_planted": [
              {
                "by": "ENGINEER",
                "room": "F2_LOBBY"
              }
            ],
            "brute_smashes": [],
            "brute_moves": [
              {
                "from": "F2_LOBBY",
                "to": "F2_CAFETERIA"
              }
            ],
            "zombie_moves": [
              {
                "count": 2,
                "kind": "Shamblers",
                "from": "F1_HALL",
                "to": "F2_LOBBY"
              },
              {
                "count": 4,
                "kind": "Shamblers",
                "from": "F2_LOBBY",
                "to": "F2_CAFETERIA"
              },
              {
                "count": 2,
                "kind": "Fast Runners",
                "from": "F1_HALL",
                "to": "F2_CAFETERIA"
              }
            ],
            "barricade_changes": [
              {
                "by": "MEDIC",
                "room": "F3_ROOF",
                "gain": 2,
                "after": 9
              }
            ],
            "mauls": [],
            "flare_triggered": false,
            "power_flipped": false,
            "armory_opened": false,
            "chopper_extracted": true,
            "brute_spawned_now": false,
            "brute_vaporized_now": false,
            "turn_kills": 8
          },
          "cum_kills": 17,
          "start": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 1,
            "inventory": {
              "ammo": 19,
              "traps": 3,
              "decoys": 4
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 9,
                "runners": 3,
                "brute_hp": 22
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F3_ROOF": {
                "barricade": 7,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F2_LOBBY",
              "hp": 22
            }
          },
          "end": {
            "power_on": true,
            "armory_looted": true,
            "heavy_rifles": true,
            "flare_fired": true,
            "chopper_eta": 0,
            "inventory": {
              "ammo": 19,
              "traps": 2,
              "decoys": 3
            },
            "rooms": {
              "F1_GEN": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F1_HALL": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 3,
                "runners": 2,
                "brute_hp": 0
              },
              "F2_LOBBY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 2,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_ARMORY": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              },
              "F2_CAFETERIA": {
                "barricade": 0,
                "trap": null,
                "decoy_turns": 1,
                "shamblers": 4,
                "runners": 2,
                "brute_hp": 8
              },
              "F3_ROOF": {
                "barricade": 9,
                "trap": null,
                "decoy_turns": 0,
                "shamblers": 0,
                "runners": 0,
                "brute_hp": 0
              }
            },
            "brute": {
              "room": "F2_CAFETERIA",
              "hp": 8
            }
          },
          "squad": {
            "HEAVY": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 12,
              "end_hp": 12,
              "max_hp": 16,
              "alive": true,
              "action": "hold_fire"
            },
            "ENGINEER": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 11,
              "end_hp": 11,
              "max_hp": 11,
              "alive": true,
              "action": "plant_trap(F2_LOBBY)"
            },
            "SCOUT": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 9,
              "end_hp": 9,
              "max_hp": 10,
              "alive": true,
              "action": "throw_decoy(F2_CAFETERIA)"
            },
            "MEDIC": {
              "start_room": "F3_ROOF",
              "end_room": "F3_ROOF",
              "start_hp": 10,
              "end_hp": 10,
              "max_hp": 11,
              "alive": true,
              "action": "barricade(F3_ROOF)"
            }
          }
        }
      ]
    }
  }
};
