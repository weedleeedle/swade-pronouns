# About
This module adds a simple "Pronouns" text box to SWADE player character sheets
in Foundry VTT. That's it!

![Image of SWADE Character Sheet with added pronoun box](./example.png)

# Known Issues

# Installation

In Foundry, click "Install Module" then copy the link to the
manifest/module.json:

https://raw.githubusercontent.com/Weedleeedle/swade-pronouns/releases/latest/download/module.json

Enable the module in any world. That's it! You should now see the new 
field appear on player character sheets.

# License 

SWADE Pronouns is licensed under the [GNU GPL v3.0 License](LICENSE).
This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, 
or (at your option) any later version.

This program is distributed in the hope that it will be useful, 
but WITHOUT ANY WARRANTY; without even the implied warranty of 
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. 
See the GNU General Public License for more details.

SWADE Pronouns does not contain with it any assets or resources 
related to the SWADE system but does reference the system and
depends on it. 

# Changelog

## 1.0.0 - 2026-12-27

- Updated to Foundry v14 and SWADE version 6.0.4

This is a breaking change with previous versions of Foundry and SWADE; the module now
uses Foundry's DataModel API and so will no longer work with older versions of Foundry

- Localization support has been added

## 0.9.2 - 2025-01-12

- Tested and verified compatibility with Foundry version 13 and SWADE version 5.1.0

## 0.9.1 - 2024-11-06

### Fixed
- Fixed issue where players could only see pronouns for character sheets they
  owned.
- Localization support has been added
- Sheet will now update even if the document is closed in an atypical way
