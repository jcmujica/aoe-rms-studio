# **Age of Empires II**

# **Definitive Random Map Scripting Guide**

[CLICK HERE](https://docs.google.com/document/d/e/2PACX-1vR_I1I9u-hI2FFm-EYyjoM_-9dNJFOfTaIgr05wXNbdpv9tI18b6r18ARULy3Jqyvlq6-lc2VjX6xP4/pub) for a lightweight read-only version  
[CLICK HERE](https://docs.google.com/document/d/1jnhZXoeL9mkRUJxcGlKnO98fIwFKStP_OBozpr0CHXo/) for the version with a full document outline (also read-only; but you may request edit access)

# **Table of Contents**

[**Introduction**](#introduction)  
[**Syntax Overview**](#syntax-overview)  
[**Syntax Skeleton**](#syntax-skeleton)  
	[PLAYER\_SETUP](#\<player_setup\>)  
	[LAND\_GENERATION](#\<land_generation\>)  
	[ELEVATION\_GENERATION](#\<elevation_generation\>)  
	[CLIFF\_GENERATION](#\<cliff_generation\>)  
	[TERRAIN\_GENERATION](#\<terrain_generation\>)  
	[CONNECTION\_GENERATION](#\<connection_generation\>)  
	[OBJECTS\_GENERATION](#\<objects_generation\>)  
	[Global Syntax](#global-syntax)  
	[Random Code](#random-code)  
	[Conditionals](#conditionals)  
	[Map Sizes](#map-sizes)  
	[Math Expressions](#math-expressions)  
	[Walls](#walls)  
[**Constant Reference**](#constant-reference)  
	[Terrains](#terrains)  
	[Objects](#objects)  
	[Effects](#effect-constants)  
	[Attributes](#attribute-constants)  
	[Resources](#resource-constants)  
	[Technologies](#technology-constants)  
	[Classes](#class-constants)  
	[Miscellaneous](#miscellaneous-constants)  
[**Scripting and Testing**](#scripting-and-testing)  
	[Standard Units and Resources](#standard-units-and-resources)  
	[Game Mode Support](#game-mode-support)  
	[Testing](#testing)  
	[Publishing a Map](#publishing-a-map)  
	[Updating an Old Map for DE](#updating-an-old-map-for-de)  
[**Links and Resources**](#links-and-resources)  
	[Videos](#videos)  
	[General Guides](#general-guides)  
	[Example Scripts](#example-scripts)  
	[Syntax Highlighting](#syntax-highlighting)  
[**Appendix**](#appendix)  
	[DE Update Changelogs](#de-update-changelogs)

# **Introduction** {#introduction}

## **Foreword**

This guide is a comprehensive documentation of random map scripting in Age of Empires 2\.  It was written after the release of the Definitive Edition, but is relevant for all older versions of AoE2 as well.  It is updated regularly, especially after the Definitive Edition adds new features to random map scripting.  
If you notice typos, mistakes, inaccuracies, dead links, etc. or you have comments, suggestions or additions, contact me (on Discord) and I can fix the issue or give you commenting or editing permissions.  
**Come join the Random Map [Discord](https://discord.gg/a4n3zt5EST) to chat with other map scripters\!**  
Have fun map scripting\!  \~Zetnus

## **What is an RMS?**

RMS stands for Random Map Script.  An RMS is what the game uses to randomly generate maps (such as Arabia or Black Forest).  Random Map Scripts are NOT scenarios and are NOT produced in the in-game editor (but they can be *generated* and *tested* in the editor).  They look different every time.  They are plain text files (with the extension .rms) and are made in any text editor (like Notepad).  Just click "save as" and type .rms as the extension.  The community has made RMS syntax highlighters for numerous common text editors (see the [Syntax Highlighting](#syntax-highlighting) section at the end of this guide).

## **How to choose an RMS in-game**

To use a custom random map, you need to look under "random map", not in your scenarios list.  Change the "map style" to "custom" and then pick the map.  You can also choose a custom RMS and generate it in the scenario editor to see what it can look like.

## **Game Versions**

Age of Empires 2 has received numerous expansions, has been re-released twice, and also has community-made patches.  In order to prevent confusion, let us briefly look at these versions and what they mean for random map scripting.

[**Age of Kings**](https://www.amazon.com/Age-Empires-2-Kings-PC/dp/B00002NDRY) **(1999) (AoK) \-** The first release.  Did not support custom random map scripts.  Not played anymore, although you still can play it if you get the CD.  
[**Age of Conquerors**](https://www.amazon.com/Age-Empires-II-Gold-PC/dp/B00005N9A7) **(2000) (AoC) \-** Expansion to AoK.  Supported custom random map scripts.  Also referred to as the **CD** version of the game.  Played for many years and you can still play multiplayer on [GameRanger](http://www.gameranger.com/).  
[**Star Wars Galactic Battlegrounds**](https://store.steampowered.com/app/356500/STAR_WARS_Galactic_Battlegrounds_Saga/) **(SWGB) \-** Standalone game developed on the same engine as AoC with random map scripting support that is almost identical to AoC.  
[**UserPatch**](http://userpatch.aiscripters.net/) **(UP) \-** Community-made quality-of-life update for AoC.  Currently on version 1.5.  Originates in the AI scripting community, but also brings many new features to RM scripting.  Used as the basis for multiplayer on [Voobly](https://www.voobly.com/).  
[**HD Edition**](https://store.steampowered.com/app/221380/Age_of_Empires_II_2013/) **(2013) (HD) \-** Re-release of AoC on the Steam platform.  Eventually implemented most RMS features from UP1.4 (but not from 1.5).  Received 3 downloadable content (DLC) expansions, namely:  
[The Forgotten](https://store.steampowered.com/app/239550/Age_of_Empires_II_2013_The_Forgotten/) (AoF) \- A fan-made expansion turned official.  
[African Kingdoms](https://store.steampowered.com/app/355950/Age_of_Empires_II_2013_The_African_Kingdoms/) \- Content centered around Africa.  
[Rise of the Rajas](https://store.steampowered.com/app/488060/Age_of_Empires_II_2013_Rise_of_the_Rajas/) \- Content centered around south-east Asia.  
[**WololoKingdoms**](https://github.com/Jineapple/WololoKingdoms/releases) **(WK) \-** A fan-made mod for AoC running on UP1.5 that adds all DLC objects from the HD Edition and allows it to be used for multiplayer on [Voobly](https://www.voobly.com/).  
[**Definitive Edition**](https://store.steampowered.com/app/813780/Age_of_Empires_II_Definitive_Edition/) **(2019) (DE) \-** Remaster of the game, including all previous expansions.  Implements most UP1.5 features, and adds many new features.  Most of the RMS community now makes maps for DE.  DE has several expansions adding more civilizations and campaigns, but owning them is not required to use their new objects in RMS. Received several DLC expansions so far:  
[Lords of the West](https://store.steampowered.com/app/1389240/Age_of_Empires_II_Definitive_Edition__Lords_of_the_West/) \- Adds Burgundians and Sicilians.  
[Dawn of the Dukes](https://store.steampowered.com/app/1557210/Age_of_Empires_II_Definitive_Edition__Dawn_of_the_Dukes/) \- Adds Bohemians and Poles.  
[Dynasties of India](https://store.steampowered.com/app/1869820/Age_of_Empires_II_Definitive_Edition__Dynasties_of_India/) \- Splits the former Indians civilization into 4 new civs.  
[Return of Rome](https://store.steampowered.com/app/2141580/Age_of_Empires_II_Definitive_Edition__Return_of_Rome/) \- Adds the Romans to AoE2.  Also adds AoE1 into the AoE2 engine and game, which gives AoE1 custom random map script support.  
[The Mountain Royals](https://store.steampowered.com/app/2555420/Age_of_Empires_II_Definitive_Edition__The_Mountain_Royals/) \- Adds Georgians and Armenians.  
[Chronicles: Battle for Greece](https://store.steampowered.com/app/2805520/Age_of_Empires_II_DE__Chronicles_Battle_for_Greece/) \- Adds Athenians, Spartans, and Achaemenids, but not in ranked.  
[The Three Kingdoms](https://store.steampowered.com/app/3080080/Age_of_Empires_II_DE__The_Three_Kingdoms/) \- Adds 5 new Chinese civilizations.   
[Chronicles: Alexander the Great](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-158041/) \- Adds Macedonians, Thracians, Puru, but not in ranked.  
[The Last Chieftains](https://store.steampowered.com/app/3219700/Age_of_Empires_II_DE__The_Last_Chieftains/) \- Adds content from South America

## **Where to put a manually downloaded RMS**

If you manually download a custom RMS (rather than subscribing directly to a mod) you will need to manually place it in the correct place.  This varies by game version.

* In DE, maps can be in a subfolder of the mentioned locations, and in that case they will be grouped with other maps in the subfolder.

**DE (Steam):**  
Steam\\SteamApps\\common\\Aoe2DE\\resources\\\_common\\random-map-scripts  
or:  
Users\\\[WindowsUsername\]\\Games\\Age of Empires 2 DE\\\[UserID\]\\resources\\\_common\\random-map-scripts

* This folder does not exist by default, so you must first create it.

**DE (Microsoft Store):**  
Users\\\[WindowsUsername\]\\Games\\Age of Empires 2 DE\\\[UserID\]\\resources\\\_common\\random-map-scripts

* This folder does not exist by default, so you must first create it.

**HD:**  
Steam\\SteamApps\\common\\Age2HD\\resources\\\_common\\random-map-scripts

**AoC:**  
Microsoft Games\\Age of Empires II\\Random

**WK (local):**  
Microsoft Games\\Age of Empires II\\Games\\WololoKingdoms\\Script.Rm

**WK (Voobly):**  
Microsoft Games\\Age of Empires II\\Voobly Mods\\AOC\\Data Mods\\WololoKingdoms\\Script.Rm

**HD \+ Voobly (using the [Compatibility Patch](http://aoccs.net/)):**  
Steam\\steamapps\\common\\Age2HD\\Random

**HD \+ Voobly \+ WK:**	  
Steam\\steamapps\\common\\Age2HD\\Voobly Mods\\AOC\\Data Mods\\WololoKingdoms\\Script.Rm

## **Where to find the Standard Random Map Scripts**

You might want to look at the standard map scripts, to see what they do, and how they do it.

**DE (Steam):** AoE2DE\\resources\\\_common\\drs\\gamedata\_x2  
Note that you must create a separate renamed copy if you want to edit the official maps.

**DE (Microsoft Store):**  
You can run the game and then open AoE2DE's process location by right-clicking it in the Task Manager's Details. The actual game folder and its subfolders are readable at all times (no need to take ownership), the parent folder (WindowsApps) is the one that is unreadable.  
Note that you must create a separate renamed copy if you want to edit the official maps.

**HD:** Age2HD\\resources\\\_common\\drs\\gamedata\_x1 and Age2HD\\resources\\\_common\\drs\\gamedata\_x2  
The scripts are there as \*.rms files.  The \_x1 folder contains the AoC versions of the scripts and is used when playing with the basegame dataset in HD.  The \_x2 folder contains the updated versions, with DLC objects.

**AoC:** Age of Empires II\\Data\\gamedata\_x1.drs  
You can open the drs file with any text editor.  It will display a whole bunch of junk characters, but the map scripts are also there in plain text, so you can take a look or copy them into another file.

**WK (local):** Age of Empires II\\Games\\WololoKingdoms\\Data\\gamedata\_x1.drs  
You can open the drs file with any text editor.  It will display a whole bunch of junk characters, but the map scripts are also there in plain text, so you can take a look or copy them into another file.

**Any (local) UserPatch mod:** Age of Empires II\\Games\\ModName\\Data\\gamedata\_x1.drs  
You can open the drs file with any text editor.  It will display a whole bunch of junk characters, but the map scripts are also there in plain text, so you can take a look or copy them into another file.

## **Getting Started**

This guide is long, and reads more like a reference or a documentation of everything that is possible, rather than as an easy introduction for beginners.  If you are completely new to random map scripting it might be easier to find an existing map and take a look at the script to tweak it to observe the changes.

I can also recommend taking a look [TheMadCADer's YouTube playlist](https://www.youtube.com/watch?v=Fk9Sc6YqHFw&list=PLYYZYNnmocy0XrBC1m1xj1__xRoOri8G5)

If you want example scripts to look at and modify, take a look at [Example Scripts](#example-scripts).  
(I do **NOT** recommend using the official map scripts in DE to learn, especially not those that are based on tournament maps/versions.  The DE official Arabia script and any of the Red Bull Wololo maps are very complex.) 

A quick overview of some important sections in this guide:  
[Syntax Skeleton](#syntax-skeleton) \- lists every possible command and attribute, along with default values, a description and an example.  Refer to it when you are unsure about the usage of a command.  
[Random Code](#random-code) and [Conditionals](#conditionals) \- read these sections so that you understand how to vary things in your map.  
[Constants](#constants) and [Constant Reference](#constant-reference) \- learn how to use terrains and objects that do not have a pre-defined name.  
[Testing](#testing) and [Publishing a Map](#publishing-a-map) \- learn how to efficiently test your map and how to properly upload it.  
[Links and Resources](#links-and-resources) \- a list of external things that might be worth looking at, and also the place to pick up an RMS syntax highlighter.

# 

# **Syntax Overview** {#syntax-overview}

A random map script contains up to seven different sections.  
This is the order in which the game will use sections to generate the map:  
[**\<PLAYER\_SETUP\>**](#\<player_setup\>)   Determine player placement and modify things in the gamedata  
[**\<LAND\_GENERATION\>**](#\<land_generation\>)   Place main landmasses of terrain  
[**\<ELEVATION\_GENERATION\>**](#\<elevation_generation\>)   Create hills  
[**\<CLIFF\_GENERATION\>**](#\<cliff_generation\>)   Create cliffs  
[**\<TERRAIN\_GENERATION\>**](#\<terrain_generation\>)   Replace terrains with other terrains  
[**\<CONNECTION\_GENERATION\>**](#\<connection_generation\>)   Replace terrains between players and/or non-player lands  
[**\<OBJECTS\_GENERATION\>**](#\<objects_generation\>)   Place units, buildings, resources, etc.  
.

* The sections can be written in any order, but the game uses them in the order above.  
  * The official scripts are (historically) not written in the "correct" order.  
* Not all sections are necessary.  
  * If you don’t want cliffs, don’t include \<CLIFF\_GENERATION\>  
* You can have multiple sections of the same type.  They should function identically to a single section, except that things defined earlier or later in the script will only be true if they are defined higher up in the file than the place they are referred to, regardless of the section header.

Each section has different commands that can be used in it.  Many commands have attributes that can be used to modify the commands from their defaults.  There is also global syntax that can be used anywhere in your script (including outside of sections).

* You can use indentations, spaces, tabs, newlines freely in whichever way helps readability the most \- they are all recognized as separators.  You could write the entire script in one line and it would still work.  Just make sure everything is separated by some sort of separator.  
* The rms parser is very robust.  It will ignore things it cannot interpret or cannot place and still move on.  
* Syntax is case-sensitive.  
* Commands and attributes are usually processed in the order they appear within their section.  
* Attributes are contained in curly brackets. The brackets don't have to be on a new line, but they often are written that way.  Attributes don't have to be indented, but it helps readability if they are.  Example:

  command

  {

  attribute

  attribute2 argument

  }

* For the examples in the guide, I will generally use a more compact notation to save space:

  command {

  attribute

  attribute2 argument

  }

* One can also use even more compact notation by leaving out newlines entirely:  
  	command { attribute attribute2 argument }  
* Most attributes are optional; you can leave out an attribute and it will use its default value.  
* Attribute order within a command generally does not matter; however, if you duplicate an attribute or use mutually exclusive attributes, the final one will apply.  
* Some commands and attributes have arguments \- either numeric values or identifiers associated with terrains and objects.  
* In most cases, the parser only uses integers (whole numbers); if you use a decimal, it will ignore everything past the decimal point (or comma, or any other non-numeric character).  
  * DE allows some attributes to accept floating-point (decimal) values.  Check the description in the syntax reference section\!  
* Negative numbers can be used, but it only makes sense to do so for some arguments.  
* In UP and DE, [**rnd(min,max)**](#rnd\(min,max\)) can be used instead of a numeric argument to pick a random number between min and max (inclusive).  Make sure not to include any spaces in the whole construct\!  
* If you specify an identifier that is not defined, the parser ignores it (or substitutes the most recent valid identifier) and keeps going.  
* Not all commands and attributes work in all versions of the game \- check the description in the syntax reference section\!  
* You can use a maximum of 100000 create\_ commands per section.  Commands that are in not-chosen logical branches do not contribute to the limit when not chosen.  In all versions prior to DE, this limit is only 99\.

## 

# **Syntax Skeleton** {#syntax-skeleton}

This section shows all the possible syntax, so you can see which attributes and commands are available.  It also acts as a table of contents.  Explanations are in the next chapter.  
Arguments are listed as follows:

* N refers to a whole number.  
* F refers to a number that can optionally be a decimal.  
* % refers to a number (usually in the range 0-100).  
* TYPE refers to a constant identifier.  
* CONDITION refers to something which you expect to sometimes be true and sometimes be false; it might be a game setting, or even something you define yourself\!  
* FILENAME refers to an external file to be loaded.  
* / means that there are multiple possible commands or attributes to choose from.  In some cases (but not all), these may be mutually exclusive.

[\<PLAYER\_SETUP\>](#\<player_setup\>)  
[random\_placement](#random_placement) / [grouped\_by\_team](#grouped_by_team) / [direct\_placement](#direct_placement)  
[nomad\_resources](#nomad_resources)  
[force\_nomad\_treaty](#force_nomad_treaty)  
[behavior\_version N](#behavior_version-versionnumber)  
[override\_map\_size N](#override_map_size-sidelength)  
[set\_gaia\_civilization N](#set_gaia_civilization-civnumber)  
[ai\_info\_map\_type TYPE N N N](#ai_info_map_type-maptype-isnomad-ismichi-showtype)  
[effect\_amount TYPE TYPE TYPE F](#effect_amount-effecttype-type-attributetype-amount)  
[effect\_percent TYPE TYPE TYPE F](#effect_percent-effecttype-type-attributetype-%)  
[guard\_state TYPE TYPE F N](#guard_state-objecttype-resourcetype-resourcedelta-flags)  
[terrain\_state N N N N](#terrain_state-mode-parameter1-parameter2-flags)  
[weather\_type N N N N](#weather_type-precipitationstyle-livecolor-fogcolor-waterdirection)  
[water\_definition N](#water_definition-watertype)

[\<LAND\_GENERATION\>](#\<land_generation\>)  
[base\_terrain TYPE](#base_terrain-terraintype)  
[base\_layer TYPE](#base_layer-terraintype)  
[enable\_waves N](#enable_waves-showwaves)  
[create\_player\_lands](#create_player_lands-{-attributes-}) / [create\_land](#create_land-{-attributes-})  
{  
	[terrain\_type TYPE](#terrain_type-terraintype)  
	[land\_percent F](#land_percent-%) / [number\_of\_tiles N](#number_of_tiles-amount)  
	[base\_size N](#base_size-radius)  
	[set\_circular\_base](#set_circular_base)  
	[generate\_mode N](#generate_mode-mode)  
	[land\_position % %](#land_position-%x-%y)  
	[circle\_radius F F](#circle_radius-%radius-variance)  
	[left\_border F](#left_border-%)  
	[right\_border F](#right_border-%)  
	[top\_border F](#top_border-%)  
	[bottom\_border F](#bottom_border-%)  
	[border\_fuzziness %](#border_fuzziness-%borderadherence)  
	[clumping\_factor N](#clumping_factor-factor)  
	[land\_conformity %](#land_conformity-%)  
	[base\_elevation N](#base_elevation-height)  
	[assign\_to\_player N](#assign_to_player-playernumber) / [assign\_to TYPE N N N](#assign_to-assigntarget-number-mode-flags)  
	[zone N](#zone-zonenumber) / [set\_zone\_by\_team](#set_zone_by_team) / [set\_zone\_randomly](#set_zone_randomly)  
	[other\_zone\_avoidance\_distance N](#other_zone_avoidance_distance-tiles)  
	[min\_placement\_distance N](#min_placement_distance-tiles)  
	[land\_id N](#land_id-identifier)  
}

[\<ELEVATION\_GENERATION\>](#\<elevation_generation\>)  
[create\_elevation N](#create_elevation-maxheight-{-attributes-})  
{  
	[base\_terrain TYPE](#base_terrain-terraintype-1)  
	[base\_layer TYPE](#base_layer-terraintype-1)  
	[number\_of\_tiles N](#number_of_tiles-amount-1)  
	[number\_of\_clumps N](#number_of_clumps-amount)  
	[set\_scale\_by\_size](#set_scale_by_size) / [set\_scale\_by\_groups](#set_scale_by_groups)  
	[spacing N](#spacing-amount)  
	[enable\_balanced\_elevation](#enable_balanced_elevation)  
}

[\<CLIFF\_GENERATION\>](#\<cliff_generation\>)  
[cliff\_type TYPE](#cliff_type-clifftype)  
[min\_number\_of\_cliffs N](#min_number_of_cliffs-amount)  
[max\_number\_of\_cliffs N](#max_number_of_cliffs-amount)  
[min\_length\_of\_cliff N](#min_length_of_cliff-length)  
[max\_length\_of\_cliff N](#max_length_of_cliff-length)  
[cliff\_curliness %](#cliff_curliness-%)  
[min\_distance\_cliffs N](#min_distance_cliffs-distance)  
[min\_terrain\_distance N](#min_terrain_distance-distance)

[\<TERRAIN\_GENERATION\>](#\<terrain_generation\>)  
[color\_correction TYPE](#color_correction-colorcorrectiontype)  
[create\_terrain TYPE](#create_terrain-terraintype-{-attributes-})  
{  
	[base\_terrain TYPE](#base_terrain-terraintype-2)  
	[base\_layer TYPE](#base_layer-terraintype-2)  
	[beach\_terrain TYPE](#beach_terrain-terraintype)  
	[terrain\_mask N](#terrain_mask-layer)  
	[spacing\_to\_other\_terrain\_types N](#spacing_to_other_terrain_types-distance)  
	[spacing\_to\_specific\_terrain TYPE N](#spacing_to_specific_terrain-terraintype-distance)   
	[set\_flat\_terrain\_only](#set_flat_terrain_only)  
	[land\_percent %](#land_percent-%-1) / [number\_of\_tiles N](#number_of_tiles-amount-2)  
	[number\_of\_clumps N](#number_of_clumps-amount-1)  
	[clumping\_factor N](#clumping_factor-factor-1)  
	[set\_scale\_by\_size](#set_scale_by_size-1) / [set\_scale\_by\_groups](#set_scale_by_groups-1)  
	[set\_avoid\_player\_start\_areas N](#set_avoid_player_start_areas-distance)  
	[height\_limits N N](#height_limits-min-max)  
}

[\<CONNECTION\_GENERATION\>](#\<connection_generation\>)  
[accumulate\_connections](#accumulate_connections)  
[create\_connect\_all\_players\_land](#create_connect_all_players_land-{-attributes-}) / [create\_connect\_teams\_lands](#create_connect_teams_lands-{-attributes-}) / [create\_connect\_all\_lands](#create_connect_all_lands-{-attributes-}) / [create\_connect\_same\_land\_zones](#create_connect_same_land_zones-{-attributes-}) / [create\_connect\_land\_zones N N](#create_connect_land_zones-zonenumber1-zonenumber2-{-attributes-}) / [create\_connect\_to\_nonplayer\_land](#create_connect_to_nonplayer_land-{-attributes-})  
{  
	[default\_terrain\_replacement TYPE](#default_terrain_replacement-terraintype)  
	[replace\_terrain TYPE TYPE](#replace_terrain-terraintypeold-terraintypenew)  
	[terrain\_cost TYPE F](#terrain_cost-terraintype-cost)  
	[terrain\_size TYPE N N](#terrain_size-terraintype-radius-variance)  
}

[\<OBJECTS\_GENERATION\>](#\<objects_generation\>)  
[create\_actor\_area N N N N](#create_actor_area-x-y-identifier-radius)  
[create\_object\_group TYPE](#create_object_group-groupname-{)  
{  
	[add\_object TYPE %](#add_object-objecttype-%-})  
}  
[create\_object TYPE](#create_object-objecttype-{-attributes-})  
{  
	[number\_of\_objects N](#number_of_objects-amount)  
	[number\_of\_groups N](#number_of_groups-amount)  
	[group\_variance N](#group_variance-amount)  
	[group\_placement\_radius](#group_placement_radius-radius)  
	[set\_tight\_grouping](#set_tight_grouping) / [set\_loose\_grouping](#set_loose_grouping)  
	[min\_connected\_tiles N](#min_connected_tiles-amount)  
	[resource\_delta N](#resource_delta-amount)  
	[second\_object TYPE](#second_object-objecttype)  
	[set\_scaling\_to\_map\_size](#set_scaling_to_map_size) / [set\_scaling\_to\_player\_number](#set_scaling_to_player_number)  
	[set\_place\_for\_every\_player](#set_place_for_every_player) / [place\_on\_specific\_land\_id N](#place_on_specific_land_id-identifier)  
	[avoid\_other\_land\_zones N](#avoid_other_land_zones-distance)  
	[generate\_for\_first\_land\_only](#generate_for_first_land_only)  
	[set\_gaia\_object\_only](#set_gaia_object_only)  
	[set\_gaia\_unconvertible](#set_gaia_unconvertible) / [set\_building\_capturable](#set_building_capturable)  
	[make\_indestructible](#make_indestructible)  
	[min\_distance\_to\_players N](#min_distance_to_players-distance)  
	[max\_distance\_to\_players N](#max_distance_to_players-distance)  
	[set\_circular\_placement](#set_circular_placement)  
	[terrain\_to\_place\_on TYPE](#terrain_to_place_on-terraintype)  
	[layer\_to\_place\_on TYPE](#layer_to_place_on-terraintype)  
	[ignore\_terrain\_restrictions](#ignore_terrain_restrictions)  
	[max\_distance\_to\_other\_zones N](#max_distance_to_other_zones-distance)  
	[place\_on\_forest\_zone](#place_on_forest_zone) / [avoid\_forest\_zone N](#avoid_forest_zone-distance)  
	[avoid\_cliff\_zone N](#avoid_cliff_zone-distance)  
	[min\_distance\_to\_map\_edge N](#min_distance_to_map_edge-distance)  
	[min\_distance\_group\_placement N](#min_distance_group_placement-distance)  
	[temp\_min\_distance\_group\_placement N](#temp_min_distance_group_placement-distance)  
	[find\_closest](#find_closest)  
	[find\_closest\_to\_map\_center](#find_closest_to_map_center)  
	[find\_closest\_to\_map\_edge](#find_closest_to_map_edge)  
	[enable\_tile\_shuffling](#enable_tile_shuffling)  
	[require\_path N](#require_path-deviation)  
	[force\_placement](#force_placement)  
	[actor\_area N](#actor_area-identifier)  
	[actor\_area\_radius N](#actor_area_radius-radius)  
	[override\_actor\_radius\_if\_required](#override_actor_radius_if_required)  
	[actor\_area\_to\_place\_in N](#actor_area_to_place_in-identifier)  
	[avoid\_actor\_area N](#avoid_actor_area-identifier)  
	[avoid\_all\_actor\_areas](#avoid_all_actor_areas)  
	[set\_facet N](#set_facet-facetnumber)  
	[match\_player\_civ](#match_player_civ)  
}

/\* [global syntax](#global-syntax) \*/  
/\* [comment](#comments) \*/  
[\#include\_drs FILENAME](##include_drs-filename)  
[\#includeXS FILENAME](##includexs-filename)  
[start\_random](#start_random)  
	[percent\_chance %](#end_random)  
[end\_random](#end_random)  
[rnd(N,N)](#rnd\(min,max\))  
[if CONDITION](#endif)  
[elseif CONDITION](#endif)  
[else](#endif)  
[endif](#endif)  
[\#define CONDITION](##define-conditionlabel)  
[\#const TYPE N](##const-constant-identifier)

# 

# **Syntax Reference**

## **\<PLAYER\_SETUP\>** {#<player_setup>}

Default: [random\_placement](#random_placement)  
Required section.  Determines how players will be placed, and modifies global parameters.

### **random\_placement** {#random_placement}

**Game versions:** All  
**Mutually exclusive with:** [grouped\_by\_team](#grouped_by_team)

Players are positioned in a circle with some variation.  This is the default, and will apply even if you do not type it.

**Example:**  
\<PLAYER\_SETUP\>  
random\_placement

### **grouped\_by\_team** {#grouped_by_team}

**Game versions:** UP/HD/DE  
**Mutually exclusive with:** [random\_placement](#random_placement)  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)  
**Requires:** [Team Together](#conditionals) box ticked in the lobby (on by default)

Players of the same team are positioned in close proximity to each other.  Distance between team members is double the [base\_size](#base_size-radius) used in [create\_player\_lands](#create_player_lands-{-attributes-}).

**Example:**  
\<PLAYER\_SETUP\>  
grouped\_by\_team

### **direct\_placement** {#direct_placement}

**Game versions:** UP/DE  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)

Allows the [land\_position](#land_position-%x-%y) attribute in [create\_land](#create_land-{-attributes-}) to be used in combination with the [assign\_to\_player](#assign_to_player-playernumber) or [assign\_to](#assign_to-assigntarget-number-mode-flags) attributes to individually position players at exact positions on the map.

* On UP, \!P will be appended to the map name in the objectives window.  
* On UP, it can be used in combination with [random\_placement](#random_placement) / [grouped\_by\_team](#grouped_by_team) but it only works when using [land\_position](#land_position-%x-%y)  
* On DE, it disables [random\_placement](#random_placement) and [grouped\_by\_team](#grouped_by_team), but doesn't necessarily require [land\_position](#land_position-%x-%y) \- it is possible to just specify borders instead.  If used with [create\_player\_lands](#create_player_lands-{-attributes-}), these lands will be positioned entirely at random (ignoring the normal circular positioning), so this is usually not desirable.


**Example:** Directly place player 1 at the center of the map (50%, 50%).  
\<PLAYER\_SETUP\>  
direct\_placement  
\<LAND\_GENERATION\>  
create\_land {  
	terrain\_type DESERT  
	land\_percent 3  
	land\_position 50 50  
	assign\_to\_player 1  
}

### **nomad\_resources** {#nomad_resources}

**Game versions:** UP/HD/DE  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)

Adds the cost of a town center (275 Wood, 100 Stone) to every player's starting resources.  Use this in your custom nomad map if you want players to be able to build a town center without first gathering wood.

* In DE, this adds the actual cost of a town center for the player's civilization.  ie. Incas only get an extra 85 stone.

**Example:**  
\<PLAYER\_SETUP\>  
nomad\_resources

### **force\_nomad\_treaty** {#force_nomad_treaty}

**Game versions:** DE only

Activates a treaty period on nomad maps which lasts until every player has completed a town center or until 5 min have elapsed, whichever occurs first.  Nomad treaty prevents combat and prevents construction within 10 tiles of another player's town center (foundation).

* The border of the 10 tile radius is visible in explored tiles, which makes finding enemy town centers much easier.  For this reason, nomad maps for tournament games often intentionally choose not to have a nomad treaty, while instead having rules against early villager fighting.

**Example:**  
\<PLAYER\_SETUP\>  
nomad\_resources  
force\_nomad\_treaty

### **behavior\_version  VersionNumber** {#behavior_version-versionnumber}

**Game versions:** DE only  
**Arguments:**

* **VersionNumber** \- number (0-2) (default: 0\)  
  * 0 is classic behavior, and is the default  
  * 1 is new behavior  
  * (2 supposedly changes the behavior of object placement for per-player lands, but I haven't observed any noticeable differences)  
    

Used for versioning changes that might affect how existing maps generate.  Changes land generation such that when specifying [number\_of\_tiles](#number_of_tiles-amount) or [land\_percent](#land_percent-%), the square land origin covered by the [base\_size](#base_size-radius) is included in the total, rather than being additive.  Also fixes a bug where land order would influence the generation.

* This command can be used anywhere in your script.  Player setup seems like an appropriate place to put it, so it is listed here.    
* May be used in the future to gate off more fixes and changes that might break backwards compatibility.  
* To update an old map, you must increase [number\_of\_tiles](#number_of_tiles-amount) by (([base\_size](#base_size-radius)\*2)+1)² to get the same number of tiles as you previously had.  
  * You also should increase any sub-100 [land\_percent](#land_percent-%) by an amount that varies with map size.

    
**Example:** Activate new land generation behavior in your script and observe that your lands get smaller.  
behavior\_version 1  
\<LAND\_GENERATION\>  
create\_player\_lands {  
    terrain\_type DLC\_BLACK  
    number\_of\_tiles 250  
    base\_size 12  
}

### **override\_map\_size  SideLength** {#override_map_size-sidelength}

**Game versions:** DE only  
**Arguments:** 

* **SideLength** \- number (36-480) (default: use size set in lobby) (see: [Map Sizes](#map-sizes))  
  * values smaller than 36 or larger than 480 will clamp to those limits

Used to manually adjust the square dimensions of the map.  This is used to make some of the official water maps one size larger than the size selected in the lobby.

* Only one argument is accepted, so you are still restricted to square maps.  
* This command can be used anywhere in your script.  For general usage it should be used prior to any land generation, which is why it is listed here.  
* Affects the scaling of elevation ([set\_scale\_by\_size](#set_scale_by_size) / [set\_scale\_by\_groups](#set_scale_by_groups)), terrains ([set\_scale\_by\_size](#set_scale_by_size-1) / [set\_scale\_by\_groups](#set_scale_by_groups-1)), and objects ([set\_scaling\_to\_map\_size](#set_scaling_to_map_size)).  
* Can theoretically be used multiple times.  Land generation will be based on what the current size is at that point in the script.  
* Does not influence the length of the wonder timer; it will only depend on the size set in the lobby.  
  * This can be used to reduce the wonder timer in 8 player games, by having players choose the tiny size in the lobby for a script that overrides the size to something suitable for 8 players.

**Example 1:** Make the map always generate at a size of 100x100 tiles.  
override\_map\_size 100

**Example 2:** Make a map generate somewhat larger than what is set in the lobby.  
if TINY\_MAP	override\_map\_size 144  
elseif SMALL\_MAP	override\_map\_size 168  
elseif MEDIUM\_MAP	override\_map\_size 200  
elseif LARGE\_MAP	override\_map\_size 220  
elseif HUGE\_MAP	override\_map\_size 240  
elseif GIGANTIC\_MAP	override\_map\_size 255  
endif

### **set\_gaia\_civilization  CivNumber** {#set_gaia_civilization-civnumber}

**Game versions:** DE only  
**Arguments:**

* **CivNumber** \- number (0-53) (default: 0 \- gaia) (see: [Civilizations](#civilizations))

Set the civilization for gaia to use.  This will affect the architectural style of any gaia buildings, and the appearance of any units that have regional variations.  It will also affect any civilization bonuses, upgrades and unique technologies (relevant especially for [battle royale](#battle-royale-\(de-only\)))

* The default gaia civ in DE uses the western European architectural style.  
* This command can be used anywhere in your script.  Player setup seems like an appropriate place to put it, so I have listed it here.    
* If used, **gaia effects** (see: [Effect Constants](#effect-constants)) **will no longer function** when applied to units that can be player controlled. CHECK IF FIXED  
* If used, gaia buildings with [make\_indestrucible](#make_indestructible) will be burning, so it is best not to use set\_gaia\_civilization if you wish to use indestructible gaia buildings.  
* If used multiple times, only the final instance will apply.  
* Does not work in the scenario editor.

**Example:** Create a Lithuanian monument for gaia somewhere on the map  
set\_gaia\_civilization 35  
\<OBJECTS\_GENERATION\>  
create\_object MONUMENT

### **ai\_info\_map\_type  MapType  IsNomad  IsMichi  ShowType** {#ai_info_map_type-maptype-isnomad-ismichi-showtype}

**Game versions:** All  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)  
**Arguments:**

* **MapType** \- map type constant (see: [Map Types](#map-types)) (default: CUSTOM)  
  * Specify a standard map type that your map is similar to.    
* **IsNomad** \- boolean (1 or 0\) (default: 0\)  
  * Specify if your map is nomad style (no town center to start with).  
  * Always use this on nomad starts since it prevents issues where ally locations are revealed (fixed in DE)  
* **IsMichi** \- boolean (1 or 0\) (default: 0\)  
  * Specify if your map is Michi style (forest completely separating players).  
* **ShowType** \- boolean (1 or 0\) (default: 0\)  
  * Specify if you want your chosen map type to be shown in the objectives window (only works in UP)  
    

Provide information about the map to AIs.  If your map is not very similar to an existing map, it is best to leave out the command entirely, or to use CUSTOM as the map type.

**Example:** A map that is a slightly modified version of Arabia and you want the objectives screen to say Arabia.  
\<PLAYER\_SETUP\>  
ai\_info\_map\_type ARABIA 0 0 1

### **effect\_amount  EffectType  Type  AttributeType  Amount** {#effect_amount-effecttype-type-attributetype-amount}

**Game versions:** UP/DE  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)**,** [UserPatch Effects Guide](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=4,44466,0,365)  
**Arguments:**

* **EffectType** \- effect constant (see: [Effect Constants](#effect-constants))  
* **Type** \- object/resource/technology/effect constant (see: [Objects](#objects), [Resource Constants](#resource-constants), [Technology Constants](#heading=h.ro59uo4jl1z3), [Miscellaneous Constants](#miscellaneous-constants), [Class Constants](#class-constants), [Advanced Genie Editor](#advanced-genie-editor))  
* **AttributeType** \- attribute constant (see: [Attribute Constants](#attribute-constants))  
* **Amount** \- number  
  * DE only: accepts floating-point values

Modify various aspects of the gamedata, specifically for your map.  See the linked guides for a better overview of the possibilities.  

* When modifying objects, you may need to target ALL hidden variations, one-by-one.  
* If an object ends up with more than 32767 hitpoints, it is instantly destroyed. Be sure to consider in-game upgrades and civ bonuses.  
* If you disable an object with this command, in-game techs/ages (unless disabled) may re-enable it. The civ tech tree may also override changes.  
* (UP only) \!C will be appended to the map name in the Objectives window.  
* In vanilla UP only, the relevant constants must first be defined before use.

**Example 1**: Add 10000 starting food.  
\<PLAYER\_SETUP\>  
effect\_amount MOD\_RESOURCE AMOUNT\_STARTING\_FOOD ATTR\_ADD 10000

**Example 2:** Houses support 10/15/20/25 population in dark/feudal/castle/imperial age.  
\<PLAYER\_SETUP\>  
effect\_amount SET\_ATTRIBUTE HOUSE ATTR\_STORAGE\_VALUE 10  
effect\_amount SET\_ATTRIBUTE HOUSE\_F ATTR\_STORAGE\_VALUE 15  
effect\_amount SET\_ATTRIBUTE HOUSE\_C ATTR\_STORAGE\_VALUE 20  
effect\_amount SET\_ATTRIBUTE HOUSE\_I ATTR\_STORAGE\_VALUE 25

**Example 3:** Rename the crocodile into an alligator.  
\<PLAYER\_SETUP\>  
effect\_amount GAIA\_SET\_ATTRIBUTE DLC\_CROCODILE ATTR\_NAME\_ID 21285  
/\* or do the following, since STRING\_ALLIGATOR is pre-defined in DE \*/  
effect\_amount GAIA\_SET\_ATTRIBUTE DLC\_CROCODILE ATTR\_NAME\_ID STRING\_ALLIGATOR

**Example 4:** Exploding villagers.  
[https://snippets.aoe2map.net/ArbalestHandCartBerserkEliteCamelArcher](https://snippets.aoe2map.net/ArbalestHandCartBerserkEliteCamelArcher)

**Example 5:** Examples from UserPatchConst file.  
\#const OUTLAW 158  
\#const RI\_LOOM 22  
\<PLAYER\_SETUP\>  
effect\_amount SET\_ATTRIBUTE VILLAGER\_CLASS ATTR\_HITPOINTS 20  
effect\_percent ADD\_ATTRIBUTE VILLAGER\_CLASS ATTR\_MOVE\_SPEED 30  
effect\_amount MUL\_ATTRIBUTE VILLAGER\_CLASS ATTR\_HITPOINTS 2  
effect\_amount MOD\_RESOURCE AMOUNT\_STARTING\_FOOD ATTR\_ADD 20  
effect\_amount MUL\_RESOURCE AMOUNT\_STARTING\_FOOD ATTR\_DISABLE 5  
effect\_amount SET\_TECH\_COST RI\_LOOM AMOUNT\_GOLD 10  
effect\_amount ADD\_TECH\_COST RI\_LOOM AMOUNT\_GOLD 20  
effect\_amount MOD\_TECH\_TIME RI\_LOOM ATTR\_SET 60  
effect\_amount ENABLE\_OBJECT TRANSPORT\_SHIP ATTR\_ENABLE 0  
effect\_amount UPGRADE\_UNIT WOLF OUTLAW 0  
effect\_amount DISABLE\_TECH RI\_LOOM ATTR\_DISABLE 22 /\* note that ENABLE\_TECH does not exist in DE, use MODIFY\_TECH instead \*/  
effect\_amount ENABLE\_TECH RI\_LOOM ATTR\_ENABLE 22  
effect\_amount MODIFY\_TECH RI\_LOOM ATTR\_SET\_TIME 60  
effect\_amount SET\_PLAYER\_DATA DATA\_CIV\_NAME\_ID ATTR\_SET 10230

### **effect\_percent  EffectType  Type  AttributeType  %** {#effect_percent-effecttype-type-attributetype-%}

**Game versions:** UP/DE  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#), [UserPatch Effects Guide](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=4,44466,0,365)  
**Arguments:**

* **EffectType** \- effect constant (see: [Effect Constants](#effect-constants))  
* **Type** \- object/resource/technology/effect constant (see: [Objects](#objects), [Resource Constants](#resource-constants), [Technology Constants](#heading=h.ro59uo4jl1z3), [Class Constants](#class-constants), [Miscellaneous Constants](#miscellaneous-constants), [Advanced Genie Editor](#advanced-genie-editor))  
* **AttributeType** \- attribute constant (see: [Attribute Constants](#attribute-constants))  
* **%** \- number  
  * DE only: accepts floating-point values

Same as [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) but allows for greater precision.  The specified value is divided by 100 so that you can use decimal values. 

**Example 1:** Add 0.3 speed to all villagers (30/100 \= 0.3)  
\<PLAYER\_SETUP\>  
effect\_percent ADD\_ATTRIBUTE VILLAGER\_CLASS ATTR\_MOVE\_SPEED 30

**Example 2:** Nerf the slinging of resources by making tributing more inefficient and moving coinage to imperial age.  
[https://snippets.aoe2map.net/GbetoEliteRattanArcherChemistryThalassocracy](https://snippets.aoe2map.net/GbetoEliteRattanArcherChemistryThalassocracy)

### **guard\_state  ObjectType  ResourceType  ResourceDelta  Flags** {#guard_state-objecttype-resourcetype-resourcedelta-flags}

**Game versions:** UP/DE  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)  
**Arguments:** 

* **ObjectType** \- object constant or class constant (see: [Objects](#objects), [Class Constants](#class-constants))  
  * for villagers use VILLAGER\_CLASS instead of VILLAGER  
* **ResourceType** \- resource amount constant (see: [Resource Constants](#resource-constants))  
* **ResourceDelta** \- number (default: 0\)  
  * DE only: accepts floating-point values  
* **Flags** \- number (0-7) (default: 0\)  
  * 0: no flags  
  * 1: lose if you do not control the specified ObjectType  
  * 2: activate a resource trickle of the ResourceType at the level of ResourceDelta/100, as long as you control ObjectType  
  * 4: invert the ObjectType requirement for the other flags  
  * add the values to apply multiple flags

Set up additional lose conditions and/or resource trickles based on controlling or not controlling a specified object.

* Only one guard\_state command can be active in your script\!  
* (UP only) If used, \!G will be appended to the map name in the Objectives window, along with the guard state details

**Example:** Activate a guardstate on the king, to make a map regicide even in other game modes.  
\<PLAYER\_SETUP\>  
guard\_state KING AMOUNT\_GOLD 0 1

**Example 2:** Slowly drain a player's food while they do not control the monument.  
\<PLAYER\_SETUP\>  
guard\_state MONUMENT AMOUNT\_FOOD \-5 6

**Example 3:** Enable a small, relic-style gold trickle and configure players to be defeated if all villagers are lost.  
\<PLAYER\_SETUP\>  
guard\_state VILLAGER\_CLASS AMOUNT\_GOLD 10 3

### **terrain\_state  Mode  Parameter1  Parameter2  Flags** {#terrain_state-mode-parameter1-parameter2-flags}

**Game versions:** UP only  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)  
**Arguments:** 

* **Mode** \- number (0) (default: 0\)  
* **Parameter1** \- number (0) (default: 0\)  
* **Parameter1** \- number (0) (default: 0\)  
* **Flags** \- number (0-7) (default: 0\)  
  * 0: no flags  
  * 1: enable building on shallows; also allows resources to be placed on shallows  
  * 2: thinner blending of shallows and beach terrain  
  * 4: changes ice blending to use shallows-style blending  
  * add the values to apply multiple flags

Changes the shallows terrain to allow it to be buildable.  Can also be used to modify shallows and ice blending properties.  There may be further unknown and undocumented functionality.

* Parameters 1 and 2 are unimplemented as far as we currently know, and the only known mode is 0, so just set the first three numbers to 0 if you use this command.

**Example:** Activate all flags to allow for buildable shallows with alternate blending  
\<PLAYER\_SETUP\>  
terrain\_state 0 0 0 7

### **weather\_type  PrecipitationStyle  LiveColor  FogColor  WaterDirection** {#weather_type-precipitationstyle-livecolor-fogcolor-waterdirection}

**Game versions:** UP only  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#), [Weather Effects Guide](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42296,,365)  
**Arguments:**

* **PrecipitationStyle** \- number (-4 to 4\) (default: 0\)  
  * 0 is no precipitation; 2 is rain; 3 is thunderstorm; 4 is snow.  
  * Precipitation goes west to east.  Use negative numbers for east to west.  
* **LiveColor** \- number (0 to 255\) (default: 0\)  
  * Color of terrain tinting in revealed areas.  
  * 0 is none; 1-255 refers to the [color palette](#heading=h.wis031bn7kgs).  
* **FogColor** \- number (0 to 255\) (default: 0\)  
  * Color of terrain tinting in the fog of war.  
  * 0 is none; 1-255 refers to the [color palette](#heading=h.wis031bn7kgs).  
* **WaterDirection** \- number (-1 to 1\) (default 0\)  
  * Direction of animated water.  
  * 0 is random; 1 is west to east; \-1 is east to west.

Set up precipitation and terrain tinting.

* It usually looks good to match the precipitation and water direction.  
* It often makes sense to pick similar colors for live and fog tinting.  
* Terrain tinting looks bad on streams and recordings, so you may want to leave it out.  
* In DE, consider using [color\_correction](#color_correction-colorcorrectiontype) and [water\_definition](#water_definition-watertype) instead.

**Example:** Westward thunderstorm  
\<PLAYER\_SETUP\>  
weather\_type \-3 16 0 \-1

### **water\_definition  WaterType** {#water_definition-watertype}

**Game versions:** DE only  
**Arguments:**

* **WaterType** \- water color correction constant (see: [Water Definitions](#water-definitions)) (default: 0 (sunny daytime))  
  * Since none of the constants are pre-defined, you will have to define them yourself with [\#const](##const-constant-identifier) before using them.

Specify a water profile to apply on your map.  Each option applies different color correction, waves and reflections to 3D water.  

* Not visible if the "Render 3D Water" setting is disabled.  
* Waves on shorelines are controlled by [enable\_waves](#enable_waves-showwaves).  
* General color correction is controlled by [color\_correction](#color_correction-colorcorrectiontype).  
* on UP, use [weather\_type](#weather_type-precipitationstyle-livecolor-fogcolor-waterdirection) instead.

**Example:** Water with rapid waves and limited sunlight.  
\<PLAYER\_SETUP\>  
\#const HURRICANE 8  
water\_definition HURRICANE

## 

## **\<LAND\_GENERATION\>** {#<land_generation>}

Place large areas of terrain, including the player starting areas.  Required if you want to place players.  Land origins (square bases) are placed in order. After all origins are placed, all lands grow simultaneously from their origins outwards in all directions to fill the amount of space specified for each land, or until they run into a border or another land.  **Land growth happens all at once\!**  
**External guide:** [Land Generation in Age of Empires II](https://www.dropbox.com/scl/fi/gmk0lmwsknu8mlssgd2mb/LandStyles_explained_jan19.docx?rlkey=pbizy742b6xi5vldxzfx17mkb&dl=1)

### **base\_terrain  TerrainType** {#base_terrain-terraintype}

**Game versions:** All  
**See also:** [base\_terrain (elevation)](#base_terrain-terraintype-1), [base\_terrain (terrain)](#base_terrain-terraintype-2)  
**Arguments:** 

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: GRASS)

Specify a terrain to initially fill the map.  Maps with rivers going through them or oceans on the outside usually use water.  Maps with forest on the outside usually use forest terrain.

**Example:** Fill the map with water  
\<LAND\_GENERATION\>  
base\_terrain WATER

### **base\_layer  TerrainType** {#base_layer-terraintype}

**Game versions:** DE only  
**See also:** [base\_layer (elevation)](#base_layer-terraintype-1), [base\_layer (terrain)](#base_layer-terraintype-2)  
**Arguments:** 

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: no layered terrain)

Specify a terrain to layer on top of the map's [base\_terrain](#base_terrain-terraintype).  This layered terrain is visual only, and does not confer any terrain properties or object restrictions.

* Must be used AFTER [base\_terrain](#base_terrain-terraintype).  
* If used, you must specify the same [base\_layer](#base_layer-terraintype-1) in [create\_elevation](#create_elevation-maxheight-{-attributes-}), should you want to generate elevation on the map base terrain.

**Example:** Initially fill the map with dirt3, and layer snow on top of that  
\<LAND\_GENERATION\>  
base\_terrain DIRT3  
base\_layer SNOW

### **enable\_waves  ShowWaves** {#enable_waves-showwaves}

**Game versions:** DE only  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)  
**Arguments:** 

* **ShowWaves** \- boolean (1 or 0\) (default: 1\)

Enabled by default, so you only need to include it if you want to disable animated beach waves on your map.

* Waves are only visible if the player has "Render Beach Waves" turned on in the game settings.  
* This setting only applies to waves where water borders land.  Waves in general are controlled by [water\_definition](#water_definition-watertype).

**Example:** Disable beach waves  
\<LAND\_GENERATION\>  
enable\_waves 0

### **create\_player\_lands  { Attributes }**  {#create_player_lands-{-attributes-}}

**Game versions:** All

Creates a land for every player.

* Usually this command is used only once, but it can be repeated to, for example, give every player two starting towns.  
* Not required.  You can use [create\_land](#create_land-{-attributes-}) with the [assign\_to\_player](#assign_to_player-playernumber) or [assign\_to](#assign_to-assigntarget-number-mode-flags) attributes to give lands directly to individual players instead (or in addition to creating player lands).  
* If you do not give players any lands at all, you cannot give them any starting units or resources.  They will start at an entirely random location with only a town center, villagers and scout.  This is NOT recommended.  
* DE: using [direct\_placement](#direct_placement) with create\_player\_lands disables the circular land positioning, so this is usually not desirable.

**Example:** Create player lands made of dirt  
\<LAND\_GENERATION\>  
create\_player\_lands {  
	terrain\_type DIRT  
	land\_percent 20  
}

### **create\_land  { Attributes }**  {#create_land-{-attributes-}}

**Game versions:** All

Create a single non-player (neutral) land.

* Can be assigned to a player with [assign\_to\_player](#assign_to_player-playernumber) or [assign\_to](#assign_to-assigntarget-number-mode-flags)

**Example:** Create a lake in the center  
\<LAND\_GENERATION\>  
create\_land {  
	terrain\_type WATER  
	land\_percent 10  
land\_position 50 50  
}

### **terrain\_type  TerrainType** {#terrain_type-terraintype}

**Game versions:** All  
**Arguments:** 

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: GRASS)

Specify which terrain the land should have.  

**Example:** Create player lands made of dirt  
\<LAND\_GENERATION\>  
create\_player\_lands {  
	terrain\_type DIRT  
	land\_percent 20  
}

### **land\_percent  %** {#land_percent-%}

**Game versions:** All  
**See also:** [land\_percent (terrain)](#land_percent-%-1)  
**Mutually exclusive with:** [number\_of\_tiles](#number_of_tiles-amount)  
**Arguments:**

* **%** \- number (0-100) (default: 100\)  
* DE only: accepts floating-point values

Percentage of the total map that the land should grow to cover.

* If land growth is constrained by borders or other lands, lands may be smaller than specified.  
* For player lands ([create\_player\_lands](#create_player_lands-{-attributes-})) the percentage is divided equally between all players.

**Example:** Allocate 20% total of the map toward player lands  
\<LAND\_GENERATION\>  
create\_player\_lands {  
	terrain\_type DIRT  
	land\_percent 20  
}

### **number\_of\_tiles  Amount** {#number_of_tiles-amount}

**Game versions:** All  
**See also:** [number\_of\_tiles (elevation)](#number_of_tiles-amount-1), [number\_of\_tiles (terrain)](#number_of_tiles-amount-2)  
**Mutually exclusive with:** [land\_percent](#land_percent-%)  
**Arguments:**

* **Amount** \- number (default: [land\_percent](#land_percent-%) 100\)

Fixed number of tiles that the land should grow by.

* Total size of the land is number\_of\_tiles in addition to the square origin specified by [base\_size](#base_size-radius)  
  * When using [behavior\_version](#behavior_version-versionnumber) 1, the square origin is included in the total number\_of\_tiles, resulting in smaller lands, unless compensated for.  
* For player lands ([create\_player\_lands](#create_player_lands-{-attributes-})) each player is given the specified number of tiles.

**Example:** Give every player 300 tiles  
\<LAND\_GENERATION\>  
create\_player\_lands {  
	terrain\_type DIRT  
	number\_of\_tiles 300  
}

### **base\_size  Radius** {#base_size-radius}

**Game versions:** All  
**Arguments:**

* **Radius** \- number (default: 3\)

Square radius of the initially placed land origin, before any growth.

* The default of 3 results in a 7x7 land origin (49 tiles total).  
* base\_size will produce a perfect square if used with [land\_percent](#land_percent-%) 0 or [number\_of\_tiles](#number_of_tiles-amount) 0\.  
* Can be turned into a circle with [set\_circular\_base](#set_circular_base).  
* base\_size is the minimum distance that a land will be placed from the edge of the map.  
* Land bases are placed sequentially, so if they are large and overlap, the land placed last will be the one visible in the overlapping region.  
* Non-player land bases will not overlap with each other, unless...  
  * If base\_size for non-player lands is too large, the land will fail to find a valid position and will be placed at the center of the map, overlapping any other lands at the center.

**Example:** Create a 13x13 square of ice  
\<LAND\_GENERATION\>  
create\_land {  
terrain\_type ICE  
base\_size 6  
number\_of\_tiles 0  
}

### **set\_circular\_base** {#set_circular_base}

**Game versions:** DE only

The square land origin becomes a circle of the size that would be exactly inscribed by the square.

* Land origins with a [base\_size](#base_size-radius) of 3 or smaller will still be a perfect square, while larger bases will be more obviously circular.  
* Can be used to produce a perfect circle if combined with [land\_percent](#land_percent-%) 0 or [number\_of\_tiles](#number_of_tiles-amount) 0\.  
* BUG: when combined with [base\_elevation](#base_elevation-height), the whole square will be elevated.  This can be prevented by adding [land\_conformity](#land_conformity-%) 99\.

**Example:** Create a 12x12 circle of desert for each player  
\<LAND\_GENERATION\>  
create\_player\_lands {  
    terrain\_type DESERT  
    land\_percent 0  
    base\_size 12  
    set\_circular\_base  
}

### **generate\_mode  Mode** {#generate_mode-mode}

**Game versions:** DE only  
**Arguments:**

* **Mode** \- boolean (1 or 0\) (default: 0 (lands are not placed in corners))

By default [lands](#create_land-{-attributes-}) are positioned at random in a cross-shaped area, and will never be in the corners.  Setting the generate mode to 1 will allow lands to be randomly positioned anywhere, including the corners.

* No effect for [create\_player\_lands](#create_player_lands-{-attributes-}).  
* No effect when using [assign\_to\_player](#assign_to_player-playernumber) or [assign\_to](#assign_to-assigntarget-number-mode-flags) for [create\_land](#create_land-{-attributes-}), unless [direct\_placement](#direct_placement) is specified in [\<PLAYER\_SETUP\>](#\<player_setup\>).

**Example:** Create 4 ponds that can appear anywhere, including in the corners.  
\<LAND\_GENERATION\>  
create\_land { generate\_mode 1 terrain\_type WATER land\_percent 1 }  
create\_land { generate\_mode 1 terrain\_type WATER land\_percent 1 }  
create\_land { generate\_mode 1 terrain\_type WATER land\_percent 1 }  
create\_land { generate\_mode 1 terrain\_type WATER land\_percent 1 }

### **land\_position  %X  %Y** {#land_position-%x-%y}

**Game versions:** All  
**Arguments:**

* **%X** \- number (0-99) (default: random\*)  
* **%Y** \- number (0-99) (default: random\*)   
* Note that 100 for the X coordinate, 99 for the Y coordinate (or anything outside the map) will crash the game if your map uses [\<CONNECTION\_GENERATION\>](#\<connection_generation\>) and has a connection that needs to reach this land specifically, or if the land uses [assign\_to\_player](#assign_to_player-playernumber).  It will also crash the game if you attempt to place objects on the land with [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier).  
* **\***lands without land\_position will have their randomly chosen origin in a cross-shaped area and will never be in the corners (unless [generate\_mode](#generate_mode-mode) is set to 1\)  
* DE only: accepts floating-point values


Specify the exact origin point for a land, as a percentage of total map dimensions.

* land\_position 50 50 is the center of the map.  
* land\_position 0 0 is the west corner, 99 99 is the east corner, 99 0 is the north corner, 0 99 is the south corner.  
  	![][image1]  
* Ignores border restrictions  
* If placed outside of specified [borders](#left_border-%), the land will not grow beyond its [base\_size](#base_size-radius)  
* Disabled for [create\_player\_lands](#create_player_lands-{-attributes-})  
* Disabled when using [assign\_to\_player](#assign_to_player-playernumber) or [assign\_to](#assign_to-assigntarget-number-mode-flags) for [create\_land](#create_land-{-attributes-}), unless [direct\_placement](#direct_placement) is specified in [\<PLAYER\_SETUP\>](#\<player_setup\>)  
* Positions outside of the map can theoretically be used if the crash conditions are avoided.

**Example:** Create a lake in the center of the map  
\<LAND\_GENERATION\>  
create\_land {  
terrain\_type WATER  
land\_percent 10  
land\_position 50 50  
}

### **circle\_radius  %Radius  Variance** {#circle_radius-%radius-variance}

**Game versions:** DE only  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)  
**Arguments:**

* **%Radius** \- number (1-50)  
  * It is a percentage of map width  
  * 0 will disable circle\_radius  
  * The standard radius for unconstrained lands is around 40  
  * Values larger than 50 will tend to force players towards the extreme edges and corners of the map  
* **Variance** \- number (default: 0\)   
  * 0 is a perfect circle with no variance  
  * 20 seems to be close to the standard amount of variance when not using circle\_radius  
  * Very large values will tend to force players towards the corners of the map  
  * Each player will vary independent of the others  
* Accepts floating-point values

Used in [create\_player\_lands](#create_player_lands-{-attributes-}) to position the player lands in a circle with equal distance to the center, with specified variance.

* Circle radius ignores any specified [borders](#left_border-%) when placing the land origins, but land growth will still be constrained by borders.  
* There is also a command called *circle\_placement* which is used in the standard maps and listed in the official documentation. That command is non-functional.  
* If used for multiple unique [create\_player\_lands](#create_player_lands-{-attributes-}) commands, only the final radius will apply.  
  * BUG: if used for multiple player lands while also using [grouped\_by\_team](#grouped_by_team), the additional land positions will not generate properly.  
* If used for [create\_land](#create_land-{-attributes-}), it will still apply to player lands normally.  
* See [Circle Radius Comparison](#circle-radius-comparison) in the appendix for a comparison of not using circle\_radius to a radius with no variance.

**Example:** Place player lands in a perfect circle close to the center of the map.  
\<LAND\_GENERATION\>  
create\_player\_lands {  
terrain\_type DIRT  
number\_of\_tiles 100  
circle\_radius 20 0  
}

### **left\_border  %** {#left_border-%}

### **right\_border  %** {#right_border-%}

### **top\_border  %** {#top_border-%}

### **bottom\_border  %** {#bottom_border-%}

**Game versions:** All  
**Arguments:**

* **%** \- number (0-99) (default: 0\)  
* DE only: accepts floating-point values

Specify a percentage of map width for land placement and growth to stay away from a given border.

* Left is southwest; right is northeast, top is northwest; bottom is southeast  
  ![][image1]  
* There is a hard-coded feature that makes lands look like octagons instead of squares when constrained by borders.  
* Borders shift the entire circle of all the player lands  
* You cannot have multiple rings of player lands with different borders; they will all be in the same circle  
* Due to rounding, the exact number of tiles that a given % value corresponds to may not be the same for each side.    
  * For example, to stop 2 tiles from the edge on a tiny (120x120) map, a value of 2 must be used for the top and left borders, but a value of 3 is needed for the bottom and right borders.  
* Negative values can be used, as long as the land origin stays inside the map.  To ensure this, do one of the following:  
  * Specify a [land\_position](#land_position-%x-%y) within the map  
  * Specify a sufficiently large [base size](#base_size-radius) (this may require manually scaling of base\_size with map size)  
* BUG: asymmetric borders for player lands can cause issues when the top\_border is larger than other borders (External reference: [RMS Border Bugs Exposed](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=28,42496,0,365)).  Avoid this by always using another border along with top\_border when creating player lands.


**Example:** Place all players in the top corner of the map.  
\<LAND\_GENERATION\>  
create\_player\_lands {  
	terrain\_type DIRT  
	land\_percent 100  
bottom\_border 60  
left\_border 60  
}

### **border\_fuzziness  %BorderAdherence**  {#border_fuzziness-%borderadherence}

**Game versions:** All  
**Arguments:**

* **%BorderAdherence** \- number (0-100) (default: 20\)

Specifies the extent to which land growth respects [borders](#left_border-%) and actually stops at a border.

* Low values allow lands to exceed specified borders, giving ragged looking edges when land is constrained by borders.  
* 0 causes land growth to ignore borders entirely.  
* 100 (or any negative value) means that borders are fully respected, resulting in perfectly straight lands along borders.

**Example:** Central desert with very fuzzy borders  
\<LAND\_GENERATION\>  
create\_land {      
terrain\_type DESERT  
land\_position 50 50  
land\_percent 100  
left\_border 40  
right\_border 40  
top\_border 40  
bottom\_border 40  
border\_fuzziness 2  
}

### **clumping\_factor  Factor** {#clumping_factor-factor}

**Game versions:** All  
**See also:** [clumping\_factor (terrain)](#clumping_factor-factor-1)  
**Arguments:**

* **Factor** \- number (default: 8 \- different than for terrains)  
  * Useful range of about 0-40

The extent to which land growth prefers to clump together near existing tiles.  Moderate values (11-40) create rounder lands, while low values (0-10) create more irregular lands, and high values (40+) create lands that extend in one direction away from the origin.  Negative values create extremely snakey lands, and are generally not recommended.

**Example:** Create an irregularly shaped lake  
\<LAND\_GENERATION\>  
create\_land {      
terrain\_type WATER  
land\_percent 10  
clumping\_factor 2  
}

### **land\_conformity  %** {#land_conformity-%}

**Game versions:** DE only  
**Arguments:**

* **%** \- number (-1-100)  
  * 0 is the same as not having this attribute  
  * Any negative number behaves the same  
  * 100 causes this attribute to override the [base\_size](#base_size-radius) unless [set\_circular\_base](#set_circular_base) is specified  
  * Useful ranges without [set\_circular\_base](#set_circular_base): 0\~15, 25\~35, 45\~99, 100  
  * Useful ranges with [set\_circular\_base](#set_circular_base): 0\~10, 20\~30, 40\~99, 100

Intended as a more potent version of [clumping\_factor](#clumping_factor-factor), with higher values conforming more to the shape of the land origin set with [base\_size](#base_size-radius), and with negative numbers conforming less to it.

* This attribute is currently buggy.  We have been advised to avoid using it.  
* Appears to take the tile count of the land, and apply some math to it and then set a new "radius" for the land.  With circles the radius is roughly 1/2 what it should be at any given tile count; it’s much closer to what it should be with squares.  Lands tend to not have any tiles, or very few, outside the “radius” above \~35 conformity.

### **base\_elevation  Height** {#base_elevation-height}

**Game versions:** UP/HD/DE  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)  
**Requires:** [\<ELEVATION\_GENERATION\>](#\<elevation_generation\>) section (can be empty)  
**Arguments:**

* **Height** \- number (1-16) (default: 0 \- not elevated)  
  * In UP/HD elevations higher than 7 should not be used, because objects will fail to render properly.  
  * In DE, elevations higher than 7 can be used, but may cause terrain rendering issues for certain screen resolutions, especially if you go higher than about 16\.  
  * Negative values maximally elevate a land (not recommended due to rendering issues)

Elevate the entire land to the specified height.  

* In HD/DE this will not work for lands with a water [terrain\_type](#terrain_type-terraintype)   
* Up to a height of 9 the surrounding terrains will contain the slope, with even higher values, the remaining elevation occurs within the confines of the land.

**Example:** Create a palm desert land with elevation 2\.  
\<LAND\_GENERATION\>  
create\_land {  
	terrain\_type PALM\_DESERT  
	number\_of\_tiles 128  
	base\_elevation 2  
}  
\<ELEVATION\_GENERATION\>

### **assign\_to\_player  PlayerNumber** {#assign_to_player-playernumber}

**Game versions:** All  
**Mutually exclusive with:** [assign\_to](#assign_to-assigntarget-number-mode-flags)  
**Arguments:**

* **PlayerNumber** \- number 1-8 (default: not assigned to any players)

Assign a land created with [create\_land](#create_land-{-attributes-}) to one specific player, allowing you to place starting objects on that land for that player.

* Refers to lobby order \-  the first person in the lobby is player 1, even if they are not blue.  
* If you want to support 8 players, you must individually assign lands to all 8 players.  
* Lands assigned to players who are not playing will not be created.  
* All lands belonging to players will be in a circle and [land\_position](#land_position-%x-%y) will be ignored, unless [direct\_placement](#direct_placement) is specified in [\<PLAYER\_SETUP\>](#\<player_setup\>)  
* assign\_to\_player 0 will make the land gaia's player land (not recommended\!)  
* negative values will create the land without assigning it to anyone.

**Example:** Assign a desert land to player 1  
\<LAND\_GENERATION\>  
create\_land {  
	terrain\_type DESERT  
	land\_percent 3  
	assign\_to\_player 1  
}

### **assign\_to  AssignTarget  Number  Mode  Flags** {#assign_to-assigntarget-number-mode-flags}

**Game versions:** UP/DE  
**Mutually exclusive with:** [assign\_to\_player](#assign_to_player-playernumber)  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)  
**Arguments:**

* **AssignTarget** \- [AssignTargetConstant](#assign-types) (default: not assigned to any players)  
  * Options are AT\_PLAYER, AT\_COLOR, AT\_TEAM  
* **Number** \- varies depending on the AssignTarget  
  * AT\_PLAYER (1-8) \- player number (refers to lobby order)  
  * AT\_COLOR (1-8) \- player color  
  * AT\_TEAM (-10, \-4,-3,-2,-1,0,1,2,3,4) \- team number (refers to lobby order, not the number chosen by the team).  Gives the land to a player from the specified team.  
    * 0 is for un-teamed players  
    * negative values target a player NOT on the specified team  
    * \-10 gives the land to any player  
    * Teams containing only 1 player do not count as teams  
* **Mode** \- number (-1, 0\)  
  * 0 is for random selection (only matters for AT\_TEAM)  
  * \-1 is for ordered selection (based on lobby order) (only matters for AT\_TEAM)  
* **Flags** \- number (0-3)  
  * 0: no flags  
  * 1: reset players who have already been assigned before starting  
  * 2: do not remember assigning this player  
  * 3: apply the effects of both 1 and 2

A more powerful version of [assign\_to\_player](#assign_to_player-playernumber).  Assign a land created with [create\_land](#create_land-{-attributes-}) to one specific player, allowing you to place starting objects on that land for that player.

* If you want to support 8 players, you must individually assign lands for all players.  
* Lands assigned to players who are not playing will not be created.  
* All lands belonging to players will be in a circle and [land\_position](#land_position-%x-%y) will be ignored, unless [direct\_placement](#direct_placement) is specified in [\<PLAYER\_SETUP\>](#\<player_setup\>)  
* In DE and WK the AssignTargetConstants are predefined, but in vanilla UP they must be manually defined first.

**Example:** Assign a new land at the map center to a random player on team 1\.  
\<PLAYER\_SETUP\>  
direct\_placement  
\<LAND\_GENERATION\>  
create\_land {  
	terrain\_type DIRT  
	number\_of\_tiles 128  
	land\_position 50 50  
	assign\_to AT\_TEAM 1 0 0  
}

### **zone  ZoneNumber** {#zone-zonenumber}

**Game versions:** All  
**Mutually exclusive with:** [set\_zone\_by\_team](#set_zone_by_team) / [set\_zone\_randomly](#set_zone_randomly)  
**Arguments:**

* **ZoneNumber** \- number   
  * A maximum 245 should be used for lands connected with [create\_connect\_land\_zones](#create_connect_land_zones-zonenumber1-zonenumber2-{-attributes-})

Set a numeric zone.  
Lands sharing the same zone can grow to touch each other.  If two lands have different zones, and [other\_zone\_avoidance\_distance](#other_zone_avoidance_distance-tiles) is specified, land growth will avoid touching the other zone.

* Do not specify any zone if you want each player to be on their own island.  
* By default lands from [create\_player\_lands](#create_player_lands-{-attributes-}) are each in their own unique zone (PlayerNumber \- 10), while lands created with [create\_land](#create_land-{-attributes-}) all share the same zone (-10).  
* Land with zone \-12 will not belong to any zone. It will occupy less space than specified in [land\_percent](#land_percent-%) and will not count as a unique zone for the purpose of [other\_zone\_avoidance\_distance](#other_zone_avoidance_distance-tiles). Other zones are able to fully expand to cover it.  
* BUG (AoC/UP/HD): zone 99 will crash the game.  Every 6th negative zone decreasing from \-25 (-31 \-37 \-43 etc) will also crash the game. These bugs are fixed in DE.

**Example:** All players are on the same continent, the rest of the map is water.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
	terrain\_type DIRT  
	land\_percent 60  
zone 1  
}

### **set\_zone\_by\_team** {#set_zone_by_team}

**Game versions:** All  
**Mutually exclusive with:** [zone](#zone-zonenumber) / [set\_zone\_randomly](#set_zone_randomly)

For [create\_player\_lands](#create_player_lands-{-attributes-}).  Assigns the same zone to all members of the same team.  
Lands sharing the same zone can grow to touch each other.  If two lands have different zones, and [other\_zone\_avoidance\_distance](#other_zone_avoidance_distance-tiles) is specified, land growth will avoid touching the other zone.

* If used with [create\_land](#create_land-{-attributes-}), it will assign the land to the same zone as the team of player 1, even if the land is a non-player land or is the assigned land for a member of a different team.  (This is not recommended\!)  
* Team zones correspond to (TeamNumber \- 9), so team 1 is in zone \-8.

**Example:** Team Islands  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
	terrain\_type DIRT  
	land\_percent 80  
set\_zone\_by\_team  
other\_zone\_avoidance\_distance 10  
left\_border 10 right\_border 10 top\_border 10 bottom\_border 10  
}

### **set\_zone\_randomly** {#set_zone_randomly}

**Game versions:** All  
**Mutually exclusive with:** [zone](#zone-zonenumber) / [set\_zone\_by\_team](#set_zone_by_team) 

Lands with this attribute will randomly share zones with other lands.  Lands sharing the same zone can grow to touch each other.  If two lands have different zones, and [other\_zone\_avoidance\_distance](#other_zone_avoidance_distance-tiles) is specified, land growth will avoid touching the other zone.  Specifically the land gets a random zone in the range \-8 to (PlayerCount \- 9).  This means:

* The land(s) will never share a zone with a land that is given a positive numeric [zone](#zone-zonenumber) or is a non-player land without a zone assigned.  
* The land(s) may share a zone with a land that has set\_zone\_randomly or that has [set\_zone\_by\_team](#set_zone_by_team), or that has a manually specified [zone](#zone-zonenumber) in the correct range.  
* A non-player land with set\_zone\_randomly will never share a zone with player 1, if player 1 is using their default zone of \-9.

**Example:** Archipelago-styled map where players might be on the same island with allies, enemies or nobody.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
	terrain\_type DIRT  
	land\_percent 80  
set\_zone\_randomly  
other\_zone\_avoidance\_distance 10  
left\_border 10 right\_border 10 top\_border 10 bottom\_border 10  
}

### **other\_zone\_avoidance\_distance  Tiles** {#other_zone_avoidance_distance-tiles}

**Game versions:** All  
**Arguments:**

* **Tiles** \- number (default: 0\) 

Number of tiles away from a land with a different [zone](#zone-zonenumber) to stop land growth.  Used to create river maps and island maps.

* To keep two lands separated, both lands must have this attribute.  
* When different values are used for two lands, the smaller one applies.  
* This attribute also keeps randomly positioned land origins/bases the specified distance apart (regardless of zone), but can be overridden by [min\_placement\_distance](#min_placement_distance-tiles).  
* Land origins/bases may end up closer together or even touching if [land\_position](#land_position-%x-%y) is specified, or if used for player lands when there are too many players crammed on too small of a map.

**Example:**  A rivers map where all players are separated by water, and there is a neutral island in the center.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
terrain\_type GRASS  
	land\_percent 100  
other\_zone\_avoidance\_distance 10  
}  
create\_land {  
terrain\_type DIRT  
land\_percent 100  
land\_position 50 50  
zone 1  
other\_zone\_avoidance\_distance 10  
}

### **min\_placement\_distance  Tiles** {#min_placement_distance-tiles}

**Game versions:** All  
**Arguments:**

* **Tiles** \- number (default: value of [other\_zone\_avoidance\_distance](#other_zone_avoidance_distance-tiles) (default: 0)) 

Number of tiles to stay away from the origins of previously created lands when randomly selecting an origin for this land.

* If min\_placement\_distance is not specified, land origins will be positioned such that there is at least [other\_zone\_avoidance\_distance](#other_zone_avoidance_distance-tiles) worth of space between the *edges* of the square origins.  
  * min\_placement\_distance uses the *center* of the origins, so for a large [base\_size](#base_size-radius), may end up closer than an equivalent other\_zone\_avoidance\_distance.  
* If too large of a value is specified and the land cannot find a valid position, it will be placed in the center, regardless of other lands already in or near the center.  
* No effect when [land\_position](#land_position-%x-%y) is specified.  
* No effect on player lands, unless [direct\_placement](#direct_placement) is active in DE

**Example:** Create three deserts that have their origins at least 25 tiles from the other deserts.  
\<LAND\_GENERATION\>  
create\_land {  
	terrain\_type DESERT  
	land\_percent 1  
min\_placement\_distance 25  
}  
create\_land {  
	terrain\_type DESERT  
	land\_percent 1  
min\_placement\_distance 25  
}  
create\_land {  
	terrain\_type DESERT  
	land\_percent 1  
min\_placement\_distance 25  
}

### **land\_id  Identifier** {#land_id-identifier}

**Game versions:** All  
**Arguments:**

* **Identifier** \- number (min \-10) (default: no id)

Assign a numeric label to a land, which can later be used to place objects specifically on that land with [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier).  Unrelated to any zone numbers.

* Multiple lands can have the same ID.  In this case, the objects will be placed on all of them.  
* Must be used after [assign\_to\_player](#assign_to_player-playernumber) / [assign\_to](#assign_to-assigntarget-number-mode-flags) since they will reset the ID.  
* Can theoretically be used for [create\_player\_lands](#create_player_lands-{-attributes-}), but will disable the ability to use [set\_place\_for\_every\_player](#set_place_for_every_player) for object placement.  This has some application when creating "fake" player lands to generate forests or ponds between players.  
* Note that objects may be placed on surrounding terrain rather than the land itself, if the surrounding terrain is something the object can be placed on.  
* land\_id \-9 assigns the land to be the player land of gaia (not recommended\!)

**Example:** Create a tiny snowy island and place a gold mine on it.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
	terrain\_type DIRT  
	land\_percent 0  
}  
create\_land {  
	terrain\_type SNOW  
	land\_percent 0  
land\_id 13  
land\_position 50 50  
}  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
place\_on\_specific\_land\_id 13  
}

## 

## **\<ELEVATION\_GENERATION\>** {#<elevation_generation>}

Optional section used to place hills on your map.

* Elevation avoids the origins of player lands by about 9 tiles.  
* If [base\_elevation](#base_elevation-height) was specified for any lands, you must include this section, even if it is empty.  
* Elevation provides a combat bonus to higher units, and a debuff to lower units.  
* Hill positions are noticeably biased towards being placed in the south.  In DE, you should always use [enable\_balanced\_elevation](#enable_balanced_elevation) to reduce this bias.

### **create\_elevation  MaxHeight  { Attributes }**  {#create_elevation-maxheight-{-attributes-}}

**Game versions:** All  
**Arguments:**

* **MaxHeight** \- number (1-16) (default: 0 \- not elevated)

Create one or more hills of random height, up to the given height.

* When creating a single hill, this hill will always attempt to reach the height specified.  
* Hills with a small number of base tiles are not able to reach as high.  
* HD/DE: If terrain has already been elevated with a land's [base\_elevation](#base_elevation-height), new hills will be relative to that height.  
* UP: Hills always use an absolute height, even if a terrain has already been elevated with a land's [base\_elevation](#base_elevation-height)  
* Pre-DE: maximum is 7\.  
* Higher elevations towards 16 may cause unwanted behavior such as TC projectiles firing in a different way.

**Example:** Create one hill on grassy terrain.  
\<ELEVATION\_GENERATION\>  
create\_elevation 7 {  
base\_terrain GRASS  
number\_of\_tiles 600  
}

### **base\_terrain  TerrainType** {#base_terrain-terraintype-1}

**Game versions:** All  
**See also:** [base\_terrain (land)](#base_terrain-terraintype), [base\_terrain (terrain)](#base_terrain-terraintype-2)  
**Arguments:** 

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: GRASS)

Terrain on which the hill(s) should generate.  If you have multiple terrains you want hills on, then you need multiple [create\_elevation](#create_elevation-maxheight-{-attributes-}) commands.

* Note that you only need to consider terrains from [\<LAND\_GENERATION\>](#\<land_generation\>), as [\<TERRAIN\_GENERATION\>](#heading) occurs after elevation has already been placed.

**Example:** Create one hill on water terrain.  
\<ELEVATION\_GENERATION\>  
create\_elevation 7 {  
base\_terrain WATER  
number\_of\_tiles 600  
}

### **base\_layer  TerrainType** {#base_layer-terraintype-1}

**Game versions:** DE only  
**See also:** [base\_layer (land)](#base_layer-terraintype), [base\_layer (terrain)](#base_layer-terraintype-2)  
**Arguments:** 

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: any)

Use this attribute in addition to [base\_terrain](#base_terrain-terraintype-1) if (and only if) you specified a layer for the map base terrain at the beginning of [\<LAND\_GENERATION\>](#\<land_generation\>).

**Example:** Initially fill the map with dirt3, and layer snow on top of that.  Then elevate that terrain.  
\<LAND\_GENERATION\>  
base\_terrain DIRT3  
base\_layer SNOW  
\<ELEVATION\_GENERATION\>  
create\_elevation 7 {  
base\_terrain DIRT3  
base\_layer SNOW  
number\_of\_tiles 9320  
number\_of\_clumps 20  
}

### **number\_of\_tiles  Amount** {#number_of_tiles-amount-1}

**Game versions:** All  
**See also:** [number\_of\_tiles (land)](#number_of_tiles-amount), [number\_of\_tiles (terrain)](#number_of_tiles-amount-2)  
**Arguments:**

* **Amount** \- number (default: about 120 on tiny maps)

Total base tile count allocated to this [create\_elevation](#create_elevation-maxheight-{-attributes-}) command.  If [number\_of\_clumps](#number_of_clumps-amount) is specified, this value is divided equally among the clumps.

**Example:** Create one hill on grassy terrain.  
\<ELEVATION\_GENERATION\>  
create\_elevation 7 {  
base\_terrain GRASS  
number\_of\_tiles 600  
}

### **number\_of\_clumps  Amount** {#number_of_clumps-amount}

**Game versions:** All  
See also: [number\_of\_clumps (terrain)](#number_of_clumps-amount-1)  
**Arguments:**

* **Amount** \- number (default: 1\)

Number of individual hills to create.  If clumps are adjacent, the hills may merge.

**Example:** Create 4 hills of 100 tiles each.  
\<ELEVATION\_GENERATION\>  
create\_elevation 3 {  
base\_terrain GRASS  
number\_of\_tiles 400  
number\_of\_clumps 4  
}

### **set\_scale\_by\_size** {#set_scale_by_size}

**Game versions:** All  
**See also:** [set\_scale\_by\_size (terrain)](#set_scale_by_size-1)  
**Mutually exclusive with:** [set\_scale\_by\_groups](#set_scale_by_groups)

Scales [number\_of\_tiles](#number_of_tiles-amount-1) to the map size.  Unscaled value refers to a 100x100 map (see: [Map Sizes](#map-sizes) for the scaling table)

* BUG (AoC/UP/HD): the behavior of [set\_scale\_by\_size](#set_scale_by_size) and [set\_scale\_by\_groups](#set_scale_by_groups) is inverted with each attribute scaling elevation as the other one should.  This bug is fixed in DE.  
* If you see a script scaling by both size and groups, only the final attribute will apply\!  
* If you want to scale elevation by both groups and size, you must do so manually using [Conditionals](#conditionals).

**Example:** Create 4 hills which become larger on larger maps.  On a small map this will be 4 clumps with a total of 400\*2.1 \= 840 tiles.  
\<ELEVATION\_GENERATION\>  
create\_elevation 3 {  
base\_terrain GRASS  
number\_of\_tiles 400  
number\_of\_clumps 4  
set\_scale\_by\_size  
}

### **set\_scale\_by\_groups** {#set_scale_by_groups}

**Game versions:** All  
**See also:** [set\_scale\_by\_groups (terrain)](#set_scale_by_groups-1)  
**Mutually exclusive with:** [set\_scale\_by\_size](#set_scale_by_size)

Scales [number\_of\_clumps](#number_of_clumps-amount) to the map size.  Unscaled value refers to a 100x100 map (see: [Map Sizes](#map-sizes) for the scaling table)

* BUG (AoC/UP/HD): the behavior of [set\_scale\_by\_size](#set_scale_by_size) and [set\_scale\_by\_groups](#set_scale_by_groups) is inverted with each attribute scaling elevation as the other one should.  This bug is fixed in DE.  
* If you see a script scaling by both size and groups, only the final attribute will apply\!  
* Unlike for terrains, for elevation this attribute does NOT increase the total tile count.  
* If you want to scale elevation by both groups and size, you must do so manually using [Conditionals](#heading-1).

**Example:** Create 400 tiles worth of hills, with the number of hills scaling to map size.  On a small map this will be 4x2.1 \= 8 clumps and a total of 400 tiles.  
\<ELEVATION\_GENERATION\>  
create\_elevation 4 {  
base\_terrain GRASS  
number\_of\_tiles 400  
number\_of\_clumps 4  
set\_scale\_by\_groups  
}

### **spacing  Amount** {#spacing-amount}

**Game versions:** All  
**Arguments:**

* **Amount** \- number (1+) (default: 1 \- no spacing)

Number of tiles between each elevation level.  Numbers larger than 1 will produce rings of flat terrain on each level of a hill.  

**Example:** Create one large large hill with increased spacing.  
\<ELEVATION\_GENERATION\>  
create\_elevation 7 {  
base\_terrain GRASS  
number\_of\_tiles 3000  
spacing 4  
}

### **enable\_balanced\_elevation** {#enable_balanced_elevation}

**Game versions:** DE only

Removes the bias of hill placement towards the bottom (south) of the map.  Default is disabled, so you should always include this attribute\!

* Elevation will still be slightly biased towards the south, even with this attribute.  
* See [Balanced Elevation Comparison](#balanced-elevation-comparison) in the Appendix for a comparison with and without this attribute.

**Example:** Spread a large number of hills fairly across the map.  Remove enable\_balanced\_elevation to see the difference.  
\<ELEVATION\_GENERATION\>  
create\_elevation 7 {  
base\_terrain GRASS  
number\_of\_tiles 9320  
number\_of\_clumps 9320  
enable\_balanced\_elevation  
}  
\<TERRAIN\_GENERATION\>  
create\_terrain DESERT {  
base\_terrain GRASS  
land\_percent 100  
number\_of\_clumps 9320  
height\_limits 1 7  
}

## 

## **\<CLIFF\_GENERATION\>** {#<cliff_generation>}

Optional section to include rocky impassible cliffs.  
**External guide:** [All about Cliffs](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42261,,all)

* Simply typing the section header will generate default cliffs, so do not include it if you do not want cliffs\!  There are no create-commands in this section.  
* Cliffs avoid the origins of all lands by 22 tiles, and will not be placed on water terrains.  They also avoid any slopes.  
* Cliffs create a terrain under themselves.  This is terrain 16, and looks like the normal grass.  This terrain turns into the map's [base\_terrain](#base_terrain-terraintype) prior to [\<OBJECTS\_GENERATION\>](#\<objects_generation\>) but can be replaced during [\<TERRAIN\_GENERATION\>](#\<terrain_generation\>)  
  * If you want [\<CONNECTION\_GENERATION\>](#\<connection_generation\>) to avoid cliffs, you must have it avoid passing through the map's base terrain and not terrain 16\.  
* Cliffs provide a combat bonus to units shooting from the top of a cliff.

### **cliff\_type  CliffType** {#cliff_type-clifftype}

**Game versions:** DE only  
**Arguments:**

* **CliffType** \- cliff type constant (see: [Cliff Types](#cliff-types)) (default: gray granite cliffs)

Choose the color of the cliffs to match the theme of your map.  
Currently the following are available:

* CT\_GRANITE  
* CT\_DESERT  
* CT\_SNOW  
* CT\_MARBLE  
* CT\_LIMESTONE

**Example:** Make the cliffs brown to match dirt and desert terrains:  
\<CLIFF\_GENERATION\>  
cliff\_type CT\_DESERT

### **min\_number\_of\_cliffs  Amount** {#min_number_of_cliffs-amount}

### **max\_number\_of\_cliffs  Amount** {#max_number_of_cliffs-amount}

**Game versions:** All  
**Arguments:**

* **Amount** \- number (default: min 3, max 8\)  
  * Make sure min does not exceed max.

Set the minimum and maximum number of distinct cliffs to create.  The actual number of cliffs is chosen at random from between min (inclusive) and max (exclusive).  Does not scale with [map size](#map-sizes), so you must do so manually using [Conditionals](#conditionals).

**Example:** Create 5-7 cliffs on your map.  
\<CLIFF\_GENERATION\>  
min\_number\_of\_cliffs 5  
max\_number\_of\_cliffs 8

### **min\_length\_of\_cliff  Length** {#min_length_of_cliff-length}

### **max\_length\_of\_cliff  Length** {#max_length_of_cliff-length}

**Game versions:** All  
**Arguments:**

* **Length** \- number (3+) (default: min 5, max 9\)  
  * Make sure min does not exceed max, otherwise the game will crash.

Cliff lengths are chosen at random from between min and max (inclusive).  The unit is NOT tiles, but rather "cliff segments".

* Length 3 is 12 tiles, 4 is 15 tiles, 5 is 18 tiles, etc.  
* Minimum must be at least 3 for cliffs to appear at all.  
* Cliffs may end up shorter than expected if they run out of space.

**Example:** Create exactly 10 cliffs with lengths 12-18 tiles  
\<CLIFF\_GENERATION\>  
min\_number\_of\_cliffs 10  
max\_number\_of\_cliffs 10  
min\_length\_of\_cliff 3  
max\_length\_of\_cliff 5

### **cliff\_curliness  %** {#cliff_curliness-%}

**Game versions:** All  
**Arguments:**

* **%** \- number (0-100) (default: 36\)

The chance that a cliff changes direction at each segment.  Use low values for straight cliffs and high values for curly cliffs.

**Example:** Create cliffs that are more curly than usual.  
\<CLIFF\_GENERATION\>  
min\_number\_of\_cliffs 10  
max\_number\_of\_cliffs 10  
min\_length\_of\_cliff 10  
max\_length\_of\_cliff 10  
cliff\_curliness 50

### **min\_distance\_cliffs  Distance** {#min_distance_cliffs-distance}

**Game versions:** All  
**Arguments:**

* **Distance** \- number (default: 2\)

Minimum distance in "cliff units" between separate cliffs.

* 0 is 0 tiles, 1 is 3 tiles, 2 is 6 tiles, etc.

**Example:** Fill the map with cliffs that stay only 3 tiles from other cliffs.  
\<CLIFF\_GENERATION\>  
min\_number\_of\_cliffs 9999  
max\_number\_of\_cliffs 9999  
min\_distance\_cliffs 1

### **min\_terrain\_distance  Distance** {#min_terrain_distance-distance}

**Game versions:** All  
**Arguments:**

* **Distance** \- number (default: 2\)

Minimum distance in "cliff units" that cliffs will avoid water terrains by.

* 0 is 0 tiles, 1 is 3 tiles, 2 is 6 tiles, etc.  
* Note that this only considers terrains from [\<LAND\_GENERATION\>](#\<land_generation\>), as [\<TERRAIN\_GENERATION\>](#\<terrain_generation\>) occurs after cliffs have already been placed.

**Example:** Fill the map with cliffs that stay only 3 tiles from water and 0 tiles from each other.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
terrain\_type GRASS  
	land\_percent 100  
other\_zone\_avoidance\_distance 10  
}  
\<CLIFF\_GENERATION\>  
min\_number\_of\_cliffs 9999  
max\_number\_of\_cliffs 9999  
min\_distance\_cliffs 0  
min\_terrain\_distance 1

##  {#heading}

## **\<TERRAIN\_GENERATION\>** {#<terrain_generation>}

Replace terrains with other terrains.  Often used to place clumps of forest and to make the map look nice by mixing terrains for visual diversity.  Terrain generation occurs after lands, elevation and cliffs, but before connections.  Terrains are generated sequentially in the order they appear in the script.  Terrain positions cannot be directly specified.

### **color\_correction  ColorCorrectionType** {#color_correction-colorcorrectiontype}

**Game versions:** DE only  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)  
**Arguments:**

* **ColorCorrectionType** \- color correction constant (see: [Season Types](#season-types)) (default: no color correction)

Specify a color correction type to apply on your map.

* Not visible if the "Map Lighting" setting is disabled.  
* Water-specific color correction is controlled by [water\_definition](#water_definition-watertype).  
* on UP, use [weather\_type](#weather_type-precipitationstyle-livecolor-fogcolor-waterdirection) instead.

**Example:** Desert-themed lighting  
\<TERRAIN\_GENERATION\>  
color\_correction CC\_DESERT

### **create\_terrain  TerrainType  { Attributes }** {#create_terrain-terraintype-{-attributes-}}

**Game versions:** All  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: GRASS)

Create a clump of terrain.  The exact behavior is dependent on the attributes specified.

**Example:** Create a large clump of forest terrain on grass terrain  
\<TERRAIN\_GENERATION\>  
create\_terrain FOREST {  
base\_terrain GRASS  
land\_percent 10  
}

### **base\_terrain  TerrainType** {#base_terrain-terraintype-2}

**Game versions:** All  
**See also:** [base\_terrain (land)](#base_terrain-terraintype), [base\_terrain (elevation)](#base_terrain-terraintype-1)  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: GRASS)

Specify the base terrain on which you want to place your new terrain.

**Example:** Create a large clump of forest terrain on grass terrain, then create water on the forest  
\<TERRAIN\_GENERATION\>  
create\_terrain FOREST {  
base\_terrain GRASS  
land\_percent 10  
}  
create\_terrain WATER {  
    base\_terrain FOREST  
}

### **base\_layer  TerrainType** {#base_layer-terraintype-2}

**Game versions:** DE only  
**See also:** [base\_layer (land)](#base_layer-terraintype), [base\_layer (elevation)](#base_layer-terraintype-1),  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: none)

Specify a layered terrain on which you want to place your new terrain.

* If used together with [base\_terrain](#base_terrain-terraintype-2), the new terrain will be placed only where both the base and the layer apply.

**Example:** Layer desert on grass, and then place water on the layered desert.  
\<TERRAIN\_GENERATION\>  
create\_terrain DESERT {  
base\_terrain GRASS  
land\_percent 10  
terrain\_mask 1  
}  
create\_terrain WATER {  
base\_layer DESERT  
}

### **beach\_terrain  TerrainType** {#beach_terrain-terraintype}

**Game versions:** DE only  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: BEACH)

Specify a terrain that should be placed where the current terrain borders water.

* If a non-beach terrain is specified, players will not be able to build docks on this coastline  
* If a water terrain is specified, it will fully replace the terrain specified in [create\_terrain](#create_terrain-terraintype-{-attributes-}), so this is NOT recommended.   
* BUG: beach\_terrain does not work when a \<CONNECTION\_GENERATION\> section is present

**Example:** Create a dirt island with beaches that have vegetation.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
\<TERRAIN\_GENERATION\>  
create\_terrain DIRT {  
number\_of\_tiles 500  
spacing\_to\_other\_terrain\_types  
base\_terrain WATER  
beach\_terrain DLC\_BEACH2  
}

### **terrain\_mask  Layer** {#terrain_mask-layer}

**Game versions:** DE only  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)  
**Arguments:**

* **Layer** \- number (1,2) (default: 0 \- no masking)  
  * 1 \- new terrain is masked over the base terrain and inherits its properties  
  * 2 \- new terrain is masked under the base terrain and provides new properties

Enables terrain masking/layering for the terrain being created.  Terrain inherits all properties, placement restrictions, automatic objects (such as trees for forest terrains), minimap color, etc. from the terrain underneath (ie. [base\_terrain](#base_terrain-terraintype-2) when masking over, or [create\_terrain](#create_terrain-terraintype-{-attributes-}) when masking under)

* Terrain masking is a great way to blend terrains in a realistic and visually appealing manner.  
* Masking layers 1 and 2 have different visual masking patterns.  
* Terrain will have animated water if ANY of the component terrains are water.  
* Legacy terrains that are already a blend of two texture files cannot be visually masked.  They will contribute fully to the appearance of the final terrain.  These terrains are:  
  * GRASS\_SNOW, DIRT\_SNOW, \[dirt snow foundation\], DLC\_MOORLAND, DLC\_JUNGLELEAVES, \[road snow\], \[road fungus\], DLC\_DRYROAD, DLC\_JUNGLEROAD, DLC\_ROADGRAVEL  
* There are also some special cases with beach terrains, which may not always mask as expected.  (potentially a bug)

**Example:** Snow is masked on top of grass.  Will produce grass decoration objects.  
\<TERRAIN\_GENERATION\>  
create\_terrain SNOW  
{  
  base\_terrain GRASS  
  land\_percent 50  
  terrain\_mask 1  
}  
**Example2:** Snow is masked underneath grass.  Would produce snow decoration objects, if there were any in the game.  
\<TERRAIN\_GENERATION\>  
create\_terrain SNOW {  
base\_terrain GRASS  
land\_percent 50  
terrain\_mask 2   
}

### **spacing\_to\_other\_terrain\_types  Distance** {#spacing_to_other_terrain_types-distance}

**Game versions:** All  
**Arguments:**

* **Distance** \- number (default: 0\)

Minimum distance that this terrain will stay away from other terrain types.  

* Only considers existing terrains at the time of generation \- terrains generated later will need their own spacing.  
* Terrains will not stay away from the same terrain type created previously.  This requires the use of an intermediate placeholder terrain.  
* Also affects the distance that the terrain will stay away from cliffs (because cliffs generate their own terrain underneath them \- terrain 16\)  
* When used with [set\_flat\_terrain\_only](#set_flat_terrain_only) it also affects the distance that the terrain will stay away from slopes.

**Example:** Create a lake, and then fill the rest of the map with a forest which stays 10 tiles away from the water.  
\<TERRAIN\_GENERATION\>  
create\_terrain WATER {  
base\_terrain GRASS  
land\_percent 10  
}  
create\_terrain FOREST {  
base\_terrain GRASS  
spacing\_to\_other\_terrain\_types 10  
land\_percent 100  
}

### **spacing\_to\_specific\_terrain  TerrainType  Distance** {#spacing_to_specific_terrain-terraintype-distance}

**Game versions:** DE only  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains))  
* **Distance** \- number (default: 0\)

Minimum distance that this terrain will stay away from a specific terrain.

* Can be used multiple times to avoid multiple terrain types.  
* Only considers existing terrains at the time of generation \- terrains generated later will need their own spacing.  
* Cannot be used to avoid the terrain currently being placed.  Doing this will prevent the terrain from being placed at all.  
* [spacing\_to\_other\_terrain\_types](#spacing_to_other_terrain_types-distance) takes precedence if larger.

**Example:** Generate forest that stays away from various terrains.  
\<TERRAIN\_GENERATION\>  
create\_terrain FOREST {  
    base\_terrain GRASS  
    land\_percent 20  
    number\_of\_clumps 30  
    spacing\_to\_specific\_terrain WATER 15  
    spacing\_to\_specific\_terrain SHALLOW 8  
    spacing\_to\_specific\_terrain ICE 6  
    spacing\_to\_specific\_terrain DESERT 3  
}

### **set\_flat\_terrain\_only** {#set_flat_terrain_only}

**Game versions:** All  
**Requires:** [spacing\_to\_other terrain\_types](#spacing_to_other_terrain_types-distance) \> 0

The terrain will avoid sloped tiles by the distance specified in [spacing\_to\_other\_terrain\_types](#spacing_to_other_terrain_types-distance)

* Only works when a distance of at least 1 has been specified.

**Example:** Create a hill where the bottom and top are desert, but the slope is grass  
\<ELEVATION\_GENERATION\>  
create\_elevation 7 {  
base\_terrain GRASS  
number\_of\_tiles 3000  
number\_of\_clumps 1  
}  
\<TERRAIN\_GENERATION\>  
create\_terrain DESERT {  
base\_terrain GRASS  
land\_percent 100  
number\_of\_clumps 9320  
spacing\_to\_other\_terrain\_types 1  
set\_flat\_terrain\_only  
}

### **land\_percent  %** {#land_percent-%-1}

**Game versions:** All  
**See also:** [land\_percent (land)](#land_percent-%),   
**Mutually exclusive with:** [number\_of\_tiles](#number_of_tiles-amount-2)  
**Arguments:**

* **%** \- number (1-100) (default: [number\_of\_tiles](#number_of_tiles-amount-2))

Percentage of the total map allocated to this [create\_terrain](#create_terrain-terraintype-{-attributes-}) command.  If [number\_of\_clumps](#number_of_clumps-amount-1) is specified, this value is divided equally among the clumps.

* Terrain will only be replaced where the appropriate [base\_terrain](#base_terrain-terraintype-2) or [base\_layer](#base_layer-terraintype-2) is present, and will only replace the specified number of individual clumps, so it will not necessarily fill 100% of the map if set to 100\.

**Example:** Create a desert that covers 50% of the map  
\<TERRAIN\_GENERATION\>  
create\_terrain DESERT {  
base\_terrain GRASS  
land\_percent 50  
}

### **number\_of\_tiles  Amount** {#number_of_tiles-amount-2}

**Game versions:** All  
**See also:** [number\_of\_tiles (land)](#number_of_tiles-amount),  [number\_of\_tiles (elevation)](#number_of_tiles-amount-1)  
**Mutually exclusive with:** [land\_percent](#land_percent-%-1)  
**Arguments:**

* **Amount** \- number (default:122 tiles on a tiny map)

Total tile count allocated to this [create\_terrain](#create_terrain-terraintype-{-attributes-}) command.  If [number\_of\_clumps](#number_of_clumps-amount) is specified, this value is divided equally among the clumps.

**Example:** Create a 500-tile lake  
\<TERRAIN\_GENERATION\>  
create\_terrain WATER {  
base\_terrain GRASS  
number\_of\_tiles 500  
set\_avoid\_player\_start\_areas  
}

### **number\_of\_clumps  Amount** {#number_of_clumps-amount-1}

**Game versions:** All  
**See also:** [number\_of\_clumps (terrain)](#number_of_clumps-amount-1)  
**Arguments:**

* **Amount** \- number (default: 1\)  
  * A maximum of 9320 should be used when also specifying [set\_scale\_by\_groups](#set_scale_by_groups-1)

Number of individual terrain patches to create.

* If clumps are larger than expected (or total count is lower than expected), several adjacent clumps have merged.

**Example:** Create 40 forest clumps on grass terrain.  
\<TERRAIN\_GENERATION\>  
create\_terrain FOREST {  
base\_terrain GRASS  
land\_percent 20  
number\_of\_clumps 40  
}

### **clumping\_factor  Factor** {#clumping_factor-factor-1}

**Game versions:** All  
**See also:** [clumping\_factor (land)](#clumping_factor-factor)  
**Arguments:**

* **Factor** \- number (default: 20 \- different than for lands)  
  * Useful range of about 0 \- 25

The extent to which terrain tiles prefer to be together next to other tiles of the same clump.  Moderate values (5-25) create rounder terrain patches, while low values (0-5) create more irregular terrain patches.  Negative values create extremely snakey terrains.

**Example:** Create a regularly-shaped bamboo forest  
\<TERRAIN\_GENERATION\>  
create\_terrain BAMBOO {  
base\_terrain GRASS  
number\_of\_tiles 500  
clumping\_factor 20  
}

### **set\_scale\_by\_size** {#set_scale_by_size-1}

**Game versions:** All  
**See also:** [set\_scale\_by\_size (elevation)](#set_scale_by_size)  
**Mutually exclusive with:** [set\_scale\_by\_groups](#set_scale_by_groups-1)

Scales [number\_of\_tiles](#number_of_tiles-amount-2) to the map size.  Unscaled value refers to a 100x100 map (see: [Map Sizes](#map-sizes) for the scaling table)

* If you see a script scaling by both size and groups, only the final attribute will apply\!  
* If you want to scale by both groups and size, use [set\_scale\_by\_groups](#set_scale_by_groups-1) instead.

**Example:** Create 4 lakes which become larger on larger maps.  On a small map this will be 4 clumps with a total of 400\*2.1 \= 840 tiles.  
\<TERRAIN\_GENERATION\>  
create\_terrain WATER {  
base\_terrain GRASS  
number\_of\_clumps 4  
number\_of\_tiles 400  
set\_scale\_by\_size  
}

### **set\_scale\_by\_groups** {#set_scale_by_groups-1}

**Game versions:** All  
**See also:** [set\_scale\_by\_groups (elevation)](#set_scale_by_groups)  
**Mutually exclusive with:** [set\_scale\_by\_size](#set_scale_by_size-1)

Scales [number\_of\_clumps](#number_of_clumps-amount-1) to the map size.  Unscaled value refers to a 100x100 map (see: [Map Sizes](#map-sizes) for the scaling table)

* If you see a script scaling by both size and groups, only the final attribute will apply\!  
* When used with [number\_of\_tiles](#number_of_tiles-amount-1), the total tiles are also scaled to map size as well (but only for terrains, not for elevation).

**Example:** Create 400 tiles worth of lakes, with the number of lakes AND the total number of tiles scaling to map size.  On a small map this will be 4x2.1 \= 8 clumps with a total of 400\*2.1 \= 840 tiles.  
\<TERRAIN\_GENERATION\>  
create\_terrain WATER {  
base\_terrain GRASS  
number\_of\_clumps 4  
number\_of\_tiles 400  
set\_scale\_by\_groups  
}

### **set\_avoid\_player\_start\_areas  Distance** {#set_avoid_player_start_areas-distance}

**Game versions:** All  
**Arguments:**

* **Distance** \- number (default: 0 \- no avoidance)  
  * Defaults to 13, if you specify the argument but omit the distance.  
  * This argument can ONLY be specified in DE

The terrain will avoid the origins of player lands by the specified number of tiles (with some variance).

* Useful to prevent forests or water terrain from being directly under the town center.  
* In DE the distance can be adjusted.

**Example:** Forest Nothing with small clearings  
\<TERRAIN\_GENERATION\>  
create\_terrain FOREST {  
base\_terrain GRASS  
land\_percent 100  
number\_of\_clumps 999  
set\_avoid\_player\_start\_areas 12  
}

### **height\_limits  Min  Max** {#height_limits-min-max}

**Game versions:** All  
**Arguments:**

* **Min** \- number (default: none)  
* **Max** \- number (default: none)

The terrain will only be placed on tiles of height between min and max (inclusive).

* For most purposes, values between 0-7 are useful.  0 being the standard non-elevated height and 7 being the max height that can be produced by [create\_elevation](#create_elevation-maxheight-{-attributes-})

**Example:** Create a hill and place desert terrain only on the slopes  
\<ELEVATION\_GENERATION\>  
create\_elevation 7 {  
base\_terrain GRASS  
number\_of\_tiles 3000  
number\_of\_clumps 1  
}  
\<TERRAIN\_GENERATION\>  
create\_terrain DESERT {  
base\_terrain GRASS  
land\_percent 100  
number\_of\_clumps 9320  
height\_limits 1 6  
}

## 

## **\<CONNECTION\_GENERATION\>** {#<connection_generation>}

Optional section to replace terrains with other terrains, specifically along a path between the origins of lands.  Can be used to create roads between players, shallows across rivers, and to ensure that forests do not completely separate players.

* You can only specify whole systems of connections, not individual connections.    
* Connections are processed in order.  
* If the connection between two locations is not possible, that connection will not be produced at all.

### **accumulate\_connections** {#accumulate_connections}

**Game versions:** DE only

Can be used to revert a DE-specific behavior change where all connections are based on the terrain prior to connection generation, and replacing terrain created by earlier connections is impossible.

* Using this allows you to replace terrains created in previous connections.

**Example:** Create a wide gap through a forest and then run a road through the created gap.  
\<LAND\_GENERATION\>  
base\_terrain FOREST  
create\_player\_lands {  
terrain\_type FOREST  
other\_zone\_avoidance\_distance 10  
}  
\<CONNECTION\_GENERATION\>  
accumulate\_connections  
create\_connect\_all\_lands {  
replace\_terrain FOREST LEAVES  
terrain\_size FOREST 10 0  
}  
create\_connect\_all\_lands {  
replace\_terrain LEAVES ROAD  
terrain\_size LEAVES 1 0  
}

### **create\_connect\_all\_players\_land  { Attributes }** {#create_connect_all_players_land-{-attributes-}}

**Game versions:** All

Connections will be generated between the origins of all player lands, and all lands assigned to players.

* Connections may pass through neutral lands if the cost is favorable.

**Example:** connect all players with dirt terrain  
\<LAND\_GENERATION\>  
create\_player\_lands {  
terrain\_type DESERT  
number\_of\_tiles 100  
}  
\<CONNECTION\_GENERATION\>  
create\_connect\_all\_players\_land {  
default\_terrain\_replacement DIRT  
}

### **create\_connect\_teams\_lands  { Attributes }** {#create_connect_teams_lands-{-attributes-}}

**Game versions:** All

Connections will be generated between the origins of player lands belonging to members of the same team.

* Connections may pass through neutral or enemy lands if the cost is favorable.  
* By default, players are on their own team in the scenario editor, so keep this in mind when testing in the scenario editor.    
  * You can use the diplomacy tab to simulate team setups.

**Example:** connect team members with a road  
\<LAND\_GENERATION\>  
create\_player\_lands {  
terrain\_type DESERT  
number\_of\_tiles 100  
}  
\<CONNECTION\_GENERATION\>  
create\_connect\_teams\_lands {  
replace\_terrain DESERT ROAD  
replace\_terrain GRASS ROAD  
}

### **create\_connect\_all\_lands  { Attributes }** {#create_connect_all_lands-{-attributes-}}

**Game versions:** All

Connections will be generated between the origins of all lands.

**Example:** interconnect all player islands and neutral islands.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
terrain\_type DESERT  
number\_of\_tiles 100  
}  
create\_land {  
terrain\_type FOREST  
number\_of\_tiles 100  
land\_position 99 1  
}  
create\_land {  
terrain\_type PINE\_FOREST  
number\_of\_tiles 100  
land\_position 50 50  
}  
\<CONNECTION\_GENERATION\>  
create\_connect\_all\_lands {  
replace\_terrain WATER SHALLOW  
}

### **create\_connect\_same\_land\_zones  { Attributes }** {#create_connect_same_land_zones-{-attributes-}}

**Game versions:** All

Behaves identically to [create\_connect\_all\_lands](#create_connect_all_lands-{-attributes-}) 

**Example:** see [create\_connect\_all\_lands](#create_connect_all_lands-{-attributes-}) 

### **create\_connect\_land\_zones  ZoneNumber1  ZoneNumber2  { Attributes }** {#create_connect_land_zones-zonenumber1-zonenumber2-{-attributes-}}

**Game versions:** DE only  
**Arguments:**

* **ZoneNumber1 \-** numeric [zone](#zone-zonenumber) ID (maximum 245\)  
* **ZoneNumber2 \-** numeric [zone](#zone-zonenumber) ID (maximum 245\)

Generate connections between **all** lands belonging to the [zones](#zone-zonenumber) listed.

* By default lands from [create\_player\_lands](#create_player_lands-{-attributes-}) are each in their own unique zone (PlayerNumber \- 10), while lands created with [create\_land](#create_land-{-attributes-}) all share the same zone (-10).  
* If there are several lands with the same zone, these will be connected to each-other.

**Example:** connect a lake, forest and desert to each other  
create\_land {  
    terrain\_type FOREST  
    land\_percent 5  
    zone 1  
}  
create\_land {  
    terrain\_type DESERT  
    land\_percent 5  
    zone 1  
}  
create\_land {  
    terrain\_type WATER  
    land\_percent 5  
    zone 50  
}  
\<CONNECTION\_GENERATION\>  
create\_connect\_land\_zones 1 50 {  
default\_terrain\_replacement ICE   
}  
**Example2:** connect player 2 and player 4  
\<LAND\_GENERATION\>  
create\_player\_lands {  
    terrain\_type DESERT  
    land\_percent 5  
}  
\<CONNECTION\_GENERATION\>  
create\_connect\_land\_zones \-6 \-8 {  
    default\_terrain\_replacement ROAD  
}

### **create\_connect\_to\_nonplayer\_land  { Attributes }** {#create_connect_to_nonplayer_land-{-attributes-}}

**Game versions:** DE only  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)

Connect all player lands to all neutral lands, but do not directly generate connections between individual players.

* BUG: create\_connect\_to\_nonplayer\_land blocks all future connection generation  
* BUG: It also blocks all team connection generation (except those involving player 1), when used after [create\_connect\_teams\_lands](#create_connect_teams_lands-{-attributes-})


**Example:** connect players to a central desert, but not directly to each other  
\<LAND\_GENERATION\>  
create\_player\_lands {  
terrain\_type DIRT2  
number\_of\_tiles 100  
}  
create\_land {  
terrain\_type DESERT  
number\_of\_tiles 500  
land\_position 50 50  
}  
\<CONNECTION\_GENERATION\>  
create\_connect\_to\_nonplayer\_land {  
replace\_terrain GRASS ROAD2  
}

### **default\_terrain\_replacement  TerrainType** {#default_terrain_replacement-terraintype}

**Game versions:** All  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains))


Replace ALL terrain in the connection with the specified terrain.

* Useful for debugging purposes to quickly visualize all connection paths.  
* Overrides any previously specified [replace\_terrain](#replace_terrain-terraintypeold-terraintypenew) attributes; does not override future attributes.

**Example:** Replace all connecting terrain with road, but replace water with shallows instead.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
land\_percent 100  
other\_zone\_avoidance\_distance 10  
}  
\<CONNECTION\_GENERATION\>  
create\_connect\_all\_players\_land {  
default\_terrain\_replacement ROAD  
replace\_terrain WATER SHALLOW  
}  
**Example 2:** Replace everything with ice to see which routes the connections are taking.  
\<CONNECTION\_GENERATION\>  
create\_connect\_all\_lands {  
default\_terrain\_replacement ICE  
}

### **replace\_terrain  TerrainTypeOld  TerrainTypeNew** {#replace_terrain-terraintypeold-terraintypenew}

**Game versions:** All  
**Arguments:**

* **TerrainTypeOld** \- terrain constant (see: [Terrains](#terrains))  
* **TerrainTypeNew** \- terrain constant (see: [Terrains](#terrains))

If the specified terrain is part of the connection, replace it with the new terrain specified.

* This attribute can, and should, be used multiple times for different terrains.  
* A terrain can be replaced with itself.  
* Connections can pass through terrains even if they are not specified.  
* DE: The old terrain refers to the terrain that was present at the beginning of [\<CONNECTION\_GENERATION\>](#\<connection_generation\>) \- even if that terrain has already been replaced by a previous command or attribute.  This behavior can be disabled by using [accumulate\_connections](#accumulate_connections).

**Example:** replace several terrains in a connection  
\<CONNECTION\_GENERATION\>  
create\_connect\_all\_players\_land {  
replace\_terrain GRASS DIRT2  
replace\_terrain FOREST LEAVES  
replace\_terrain SNOW\_FOREST GRASS\_SNOW  
replace\_terrain DIRT DIRT3  
replace\_terrain WATER SHALLOW  
}

### **terrain\_cost  TerrainType  Cost** {#terrain_cost-terraintype-cost}

**Game versions:** All  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains))  
* **Cost** \- number (0-4294967296) (default 1\)  
  * 0 (or any negative value) means that the connection CANNOT pass through the specified terrain at all, so 1 is the "lowest" cost  
  * For most usual applications a cost range of 1-15 is sufficient  
  * DE only: accepts floating-point values  
    

The cost of having the connection run through the specified terrain. 

* This attribute can be used multiple times for different terrains.  
* If all costs are equal, the connections will be straight lines.  
* If some costs are higher, the algorithm will prefer going though lower cost routes, even if they are longer than the more direct route.  
* A cost of 0 will prevent the connection generation from running through that terrain.  If a land origin is on such a terrain, or such a terrain MUST be crossed, then the connections to that land will not be generated at all.  This can be used to manipulate connections to only connect certain lands and not others.  
  * Doing this excessively can slow down the map generation time.


**Example:** generate connections that prefer going through grass and generally avoid forests and deeper water  
\<CONNECTION\_GENERATION\>  
create\_connect\_all\_players\_land {  
replace\_terrain GRASS ROAD  
replace\_terrain FOREST LEAVES  
replace\_terrain WATER SHALLOW  
replace\_terrain MED\_WATER SHALLOW  
replace\_terrain DEEP\_WATER SHALLOW  
terrain\_cost GRASS 1  
terrain\_cost FOREST 7  
terrain\_cost WATER 7  
terrain\_cost MED\_WATER 12  
terrain\_cost DEEP\_WATER 15  
}

### **terrain\_size  TerrainType  Radius  Variance** {#terrain_size-terraintype-radius-variance}

**Game versions:** All  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains))  
* **Radius** \- number (default: 1\)  
  * Given that a Ludicrously-sized map is 480 tiles wide, 961 would be enough to cover the entire map in all situations.  
* **Variance** \- number (default: 0\) 

When a connection passes through a tile of the specified terrain, the area within radius \+/- variance will be subject to [replace\_terrain](#replace_terrain-terraintypeold-terraintypenew) / [default\_terrain\_replacement](#default_terrain_replacement-terraintype) and terrains will be replaced accordingly.

* This attribute can be used multiple times for different terrains.  
* A radius of 0 will still replace a single-tile width path.  
* Variance is randomly selected for each tile crossed.  
* If variance is larger than radius, it can reduce the radius to a negative value, in which case no terrain will be replaced around these specific locations.

**Example:** Connect players with a variable ragged-looking road, and with shallows that are slightly wider.  
\<CONNECTION\_GENERATION\>  
create\_connect\_all\_players\_land {  
replace\_terrain GRASS ROAD  
replace\_terrain WATER SHALLOW  
terrain\_size GRASS 1 1  
terrain\_size WATER 3 1  
}

## 

## **\<OBJECTS\_GENERATION\>** {#<objects_generation>}

Place buildings, units, resources, animals, straggler trees, decoration, etc.  Objects are placed in order.  Normally, only 1 object can be placed per tile.  If an object cannot find a valid position, it will not generate at all.  So you should place the most important objects first.  There are a few unusual cases:

* Creating the object VILLAGER without specifying the amount will give each civilization their correct number of starting villagers.  
  * In DE this has changed and everyone gets 3 villagers to start, with the extra ones being spawned by the town center (to prevent Chinese from being too strong on nomad starts).  
* The object SCOUT will give an eagle to mesoamerican civilizations and a scout to all other civilizations.  
* Walls have some special behavior (see: [Walls](#walls))

### **create\_actor\_area  X  Y  Identifier  Radius** {#create_actor_area-x-y-identifier-radius}

**Game versions:** DE only  
**See also:** [actor\_area](#actor_area-identifier)  
**Arguments:**

* **X** \- number (x-coordinate in tiles; see [Map Sizes](#map-sizes))  
* **Y** \- number (y-coordinate in tiles; see [Map Sizes](#map-sizes))  
* **Identifier** \- number  
* **Radius** \- number (square radius in tiles)

Create an [actor area](#actor_area-identifier) at the given location (rather than being associated with a specific object), with the ID and radius specified.

* These actor areas are created before any [create\_object](#create_object-objecttype-{-attributes-}) commands are handled, regardless of their position in the script.  
* Useful for making certain objects avoid certain positions or areas of the map  
* You can also specify coordinates outside of the map, which can be useful with a sufficiently large radius to avoid the map edges  
* Note that the X and Y coordinates are in tiles, NOT % of map width.  They must be manually scaled to map size.  See [Map Sizes](#map-sizes) for the side length on each map size.  
* Multiple actor areas can share the same identifier.  
* create\_actor\_area will **crash** the game if no lands are generated on the map.  This should not be an issue on completed maps, since you always have lands.

**Example:** Create an actor area that prevents relics from spawning near the center of the map  
\<OBJECTS\_GENERATION\>  
if TINY\_MAP    create\_actor\_area 60 60 1234 30  
elseif SMALL\_MAP create\_actor\_area 72 72 1234 36  
elseif MEDIUM\_MAP create\_actor\_area 84 84 1234 42  
elseif LARGE\_MAP create\_actor\_area 100 100 1234 50  
elseif HUGE\_MAP create\_actor\_area 110 110 1234 55  
elseif GIGANTIC\_MAP create\_actor\_area 120 120 1234 60  
elseif LUDIKRIS\_MAP create\_actor\_area 240 240 1234 120  
endif  
create\_object RELIC {  
    number\_of\_objects 500  
    set\_gaia\_object\_only  
    avoid\_actor\_area 1234  
}

### **create\_object\_group  GroupName  {** {#create_object_group-groupname-{}

### **add\_object  ObjectType  % }** {#add_object-objecttype-%-}}

**Game versions:** DE only  
**Arguments:** 

* **GroupName** \- text  
  * ANY characters are valid; convention is to use uppercase letters and underscores  
* **ObjectType** \- object constant (see: [Objects](#objects))  
* **%** \- number (0-99)

List a selection of objects with probabilities.  When the chosen constant name is used in your script, an object will be chosen from the group at random, using the specified probabilities.

* If a group of objects is placed, each one will be individually randomized.  
* If used with [set\_place\_for\_every\_player](#set_place_for_every_player), the group will be randomized each time, so a group generally should not contain objects with different resource amounts or different gameplay effects.  
* BUG:  ~~The % currently doesn't work; all objects in the group are equally likely regardless of what number you specify.~~  
  * The % now works as an inverse, where lower numbers are more likely and larger numbers are less likely (this might still be a bug).  
  * You can duplicate entries for animals you want to have more frequently as a workaround.

**Example:** Create a pool of all cow variations and then generate clusters of mixed cow variants.  
\<OBJECTS\_GENERATION\>  
create\_object\_group HERDABLE\_A {  
    add\_object DLC\_COW 25  
    add\_object DLC\_COW\_B 25  
    add\_object DLC\_COW\_C 25  
    add\_object DLC\_COW\_D 25  
}  
create\_object HERDABLE\_A {   
    number\_of\_objects 6  
    number\_of\_groups 24  
}

### **create\_object  ObjectType  { Attributes }** {#create_object-objecttype-{-attributes-}}

**Game versions:** All  
**Arguments:**

* **ObjectType** \- object constant (see: [Objects](#objects))

Place the specified object, according to the chosen attributes.

**Example:** Give all players a town center.  
\<OBJECTS\_GENERATION\>  
create\_object TOWN\_CENTER {  
set\_place\_for\_every\_player  
max\_distance\_to\_players 0  
}

### **number\_of\_objects  Amount** {#number_of_objects-amount}

**Game versions:** All  
**Arguments:**

* **Amount** \- number (default: 1\)  
  * A maximum of 9320 should be used when also specifying [set\_scaling\_to\_map\_size](#set_scaling_to_map_size)

Number of objects to create.  

**Example:** Place 10 individual gold mines on the map.  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
number\_of\_objects 10  
}

### **number\_of\_groups  Amount** {#number_of_groups-amount}

**Game versions:** All  
**Arguments:**

* **Amount** \- number (default: individual objects \- no groups)  
  * A maximum of 9320 should be used when also specifying [set\_scaling\_to\_map\_size](#set_scaling_to_map_size)

Place the specified number of groups, which each consist of the number of individual objects chosen in [number\_of\_objects](#number_of_objects-amount)

* Total objects \= [number\_of\_objects](#number_of_objects-amount) x number\_of\_groups

**Example:** Place 20 groups of each 5 boars.  
\<OBJECTS\_GENERATION\>  
create\_object BOAR {  
number\_of\_objects 5  
number\_of\_groups 20  
}

### **group\_variance  Amount** {#group_variance-amount}

**Game versions:** All  
**Arguments:**

* **Amount** \- number (default: 0\)

The [number\_of\_objects](#number_of_objects-amount) is randomly varied by up to the amount specified, with maximum variance in the positive direction being reduced by 1\.

* A minimum of 1 object will always be generated, even if the variance would make the count 0 or negative.  
* Note that each group varies independently, so this is not suitable for ensuring fair player starting resources.  Consider using [Random Code](#random-code) for such cases.

**Example:** Create 10 patches with each 2-7 forage bushes.  
\<OBJECTS\_GENERATION\>  
create\_object FORAGE {  
    number\_of\_objects 5  
    number\_of\_groups 10  
    group\_variance 3  
    set\_tight\_grouping  
}

### **group\_placement\_radius  Radius** {#group_placement_radius-radius}

**Game versions:** All  
**Arguments:** 

* **Radius** \- number (default: 3 \= a 7x7 area)

Specify the number of tiles out from the central tile that objects belonging to the same group may spawn.

* Activates grouping behavior.  
* Useful for keeping gold/stone/berries from forming long lines.  
* If the [number\_of\_objects](#number_of_objects-amount) exceeds the available number of tiles, then a perfect square worth of objects will be filled.  
* If used with a group of objects that have [set\_loose\_grouping](#set_loose_grouping) and [set\_circular\_placement](#set_circular_placement), the area will be a circle instead of a square.

**Example:** Give each player forage bushes that must stay in a 3x3 area.  
\<OBJECTS\_GENERATION\>  
create\_object FORAGE {  
number\_of\_objects 7  
set\_tight\_grouping  
group\_placement\_radius 1  
set\_gaia\_object\_only  
set\_place\_for\_every\_player  
min\_distance\_to\_players 7  
max\_distance\_to\_players 8  
}

### **set\_tight\_grouping** {#set_tight_grouping}

**Game versions:** All  
**Mutually exclusive with:** [set\_loose\_grouping](#set_loose_grouping)

Objects belonging to the same group must be in adjacent tiles.  Commonly used for berries, gold and stone.

* Activates grouping behavior.  
* Objects that are larger than one tile and cannot overlap (most buildings), will not be placed when using tight grouping.  
* NOTE: most constraints on object placement (ex. [avoid\_forest\_zone](#avoid_forest_zone-distance), [min\_distance\_to\_map\_edge](#min_distance_to_map_edge-distance), [min\_distance\_group\_placement](#min_distance_group_placement-distance), [avoid\_actor\_area](#avoid_actor_area-identifier)) apply only to the center of the group, not the individual group members.  Use [set\_loose\_grouping](#set_loose_grouping) if you want constraints to apply to group members individually.

**Example:** Far player stone.  
\<OBJECTS\_GENERATION\>  
create\_object STONE {  
number\_of\_objects 4  
group\_placement\_radius 2    
set\_tight\_grouping  
set\_gaia\_object\_only  
set\_place\_for\_every\_player  
min\_distance\_to\_players 20  
max\_distance\_to\_players 27  
}

### **set\_loose\_grouping** {#set_loose_grouping}

**Game versions:** All  
**Mutually exclusive with:** [set\_tight\_grouping](#set_tight_grouping)

Objects belonging to the same group can be placed anywhere within the confines of [group\_placement\_radius](#group_placement_radius-radius)

* Activates grouping behavior.  
* Loose grouping is the default type of grouping, so you can omit this attribute if you specify [group\_placement\_radius](#group_placement_radius-radius)  
* Commonly used for sheep and deer.  
* When used with [set\_circular\_placement](#set_circular_placement), the [group\_placement\_radius](#group_placement_radius-radius) becomes round.  
* NOTE: most constraints on object placement (ex. [avoid\_forest\_zone](#avoid_forest_zone-distance), [min\_distance\_to\_map\_edge](#min_distance_to_map_edge-distance), [min\_distance\_group\_placement](#min_distance_group_placement-distance), [avoid\_actor\_area](#avoid_actor_area-identifier)) apply to each group member individually.  However, the game doesn't check if there is enough room for the whole group to spawn when choosing a location for the group, so this can cause issues where some group members fail to spawn.  For important objects with many constraints on placement, consider using [set\_tight\_grouping](#set_tight_grouping) instead.

**Example:** Give players a group of 7 deer.  
\<OBJECTS\_GENERATION\>  
create\_object DEER {  
number\_of\_objects 7  
number\_of\_groups 1  
group\_placement\_radius 5  
set\_loose\_grouping  
set\_gaia\_object\_only  
set\_place\_for\_every\_player  
min\_distance\_to\_players 14  
max\_distance\_to\_players 22  
}

### **min\_connected\_tiles  Amount** {#min_connected_tiles-amount}

**Game versions:** DE only  
**Requires:** objects being placed in groups  
**Arguments:**

* **Amount** \- number (default: 0\)

Prevents grouped objects from being placed in an area with fewer tiles than the specified amount.  Intended to be used to keep objects off tiny islands and out of tiny forest clearings.

* BUG: Objects will be extremely biased towards being placed in the top left of the map, making this attribute useless for the intended purpose.  (Use [max\_distance\_to\_other\_zones](#max_distance_to_other_zones-distance) or [avoid\_forest\_zone](#avoid_forest_zone-distance) instead). 

**Example:** Create many groups of sheep that avoid small forest clearings and only appear in the top half of the map.  
\<LAND\_GENERATION\>  
base\_terrain  BAMBOO  
create\_player\_lands {  
    land\_percent 50  
    border\_fuzziness 1  
    left\_border 25    right\_border 25    top\_border 25    bottom\_border 25  
    zone 1  
}  
\<OBJECTS\_GENERATION\>  
create\_object SHEEP {  
    number\_of\_objects 4  
    set\_tight\_grouping  
    number\_of\_groups 150  
    min\_connected\_tiles 80  
}

### **resource\_delta  Amount** {#resource_delta-amount}

**Game versions:** UP/DE  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)  
**Arguments:**

* **Amount** \- number (default: 0\)  
  * In UP, resource amount will overflow past 32767  
  * In DE, resource amount will overflow past 2147483647 (but will become inaccurate before then)  
  * Negative values can be used to reduce the resources

Modify the amount of food/wood/gold/stone in an object.

* Does not work for farms.  
* Does not appear when testing a map from the scenario editor.  
* You can give food to wolves.  However, if a villager runs into and kills a wolf, they will automatically gather the food (instead of doing whatever you sent them to do) \- so this is not great for gameplay.

**Example:** Create gold piles that have 100 less gold in them and stone mines with 100 more stone.  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
number\_of\_objects 7  
resource\_delta \-100  
}  
create\_object STONE {  
number\_of\_objects 7  
	resource\_delta 100  
}

### **second\_object  ObjectType** {#second_object-objecttype}

**Game versions:** DE only  
**Arguments:**

* **ObjectType** \- object constant (see: [Objects](#objects))

Specify ANY object to be placed on top of the main object.

* If you are placing multiple objects, each will get the specified second object.  
* In the official maps, it used to place villagers on top of farms for empire wars.  
* second\_object can be used to bypass terrain restrictions by using an invisible placeholder object as the main object.  
  * Official placeholders are:   
    * 1543 \- on grid; no terrain restrictions  
    * 1544 \- on grid; restricted to land  
    * 1545 \- on grid; restricted to land and beaches  
    * 1546 \- on grid; restricted to beaches, shallows and water  
    * 1547 \- on grid; restricted to water  
    * 1902 \- on grid; no terrain restrictions  
    * 1905 \- on grid; restricted to land  
    * 1909 \- on grid; restricted to land and beaches  
    * 1912 \- on grid; restricted to beaches, shallows and water  
    * 1521 \- on grid; restricted to water  
  * For off-grid placeholders, any dead unit can be used, especially dead heroes that are without graphics in DE (for example, ID 647).  
  * For on-grid placeholders, try the terrain blocker (ID 1613\) or the dead fish trap (ID 278). (DO NOT USE object 1291, as a recent update made it so that this object will now permanently convert player sheep to gaia \- NEED TO CHECK \- might have been fixed).  
  * Alternatively, terrain restrictions of an object can be changed with [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) or removed entirely with [ignore\_terrain\_restrictions](#ignore_terrain_restrictions)

**Example:** Players start with a cow underneath their town center.  
\<OBJECTS\_GENERATION\>  
create\_object TOWN\_CENTER {  
set\_place\_for\_every\_player  
max\_distance\_to\_players 0  
second\_object DLC\_COW  
}

### **set\_scaling\_to\_map\_size** {#set_scaling_to_map_size}

**Game versions:** All  
**Mutually exclusive with:** [set\_scaling\_to\_player\_number](#set_scaling_to_player_number)

Scales [number\_of\_groups](#number_of_groups-amount) to the map size.  Unscaled value refers to a 100x100 map (see: [Map Sizes](#map-sizes) for the scaling table)

* If no grouping is present, scaling applies to [number\_of\_objects](#number_of_objects-amount) instead.

**Example:** Create clumps of 10 gold each and scale the number of groups to map size.  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
number\_of\_objects 10  
number\_of\_groups 3  
set\_scaling\_to\_map\_size  
set\_tight\_grouping  
}

### **set\_scaling\_to\_player\_number** {#set_scaling_to_player_number}

**Game versions:** All  
**Mutually exclusive with:** [set\_scaling\_to\_map\_size](#set_scaling_to_map_size)

Scales [number\_of\_groups](#number_of_groups-amount) to player count. This means x2 for a 2-player game and x8 for an 8-player game.

* If no grouping is present, scaling applies to [number\_of\_objects](#number_of_objects-amount) instead.

**Example:** Scale the number of relics by the number of players  
create\_object RELIC {  
number\_of\_objects 2  
set\_scaling\_to\_player\_number  
}

### **set\_place\_for\_every\_player** {#set_place_for_every_player}

**Game versions:** All  
**Mutually exclusive with:** [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier)

Place the object(s) as a personal object for each player (actually for each [player land](#create_player_lands-{-attributes-})).  Objects that cannot be owned by players (boar, gold, trees, etc.) also require [set\_gaia\_object\_only](#set_gaia_object_only) to be placed for every player.

* Only works for player lands or lands assigned to players.  Disabled by [land\_id](#land_id-identifier)  
* Objects will only be placed where they are not separated from the origin of their land by a terrain they are restricted on, unless [ignore\_terrain\_restrictions](#ignore_terrain_restrictions) is used.  
  * This means that on islands your resources will only end up on your own island  
  * It also means that player gold mines on acropolis can only be placed on the hilltops, because gold is restricted from the rock terrain.  
  * Water objects (docks/boats) CAN be placed if the player land is made of a dirt terrain type.  
  * Terrain restrictions can be bypassed by using a placeholder and [second\_object](#second_object-objecttype) or modified with [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) or removed with [ignore\_terrain\_restrictions](#ignore_terrain_restrictions)  
  * Even though road terrains are restricted for resources, they do not form a separation the way other terrains do.  
  * If [avoid\_other\_land\_zones](#avoid_other_land_zones-distance) is specified, the object will only be placed on tiles belonging to this land.

**Example:** Give every player their starting villagers.  
create\_object VILLAGER {  
set\_place\_for\_every\_player  
min\_distance\_to\_players 6  
max\_distance\_to\_players 7  
}

### **place\_on\_specific\_land\_id  Identifier** {#place_on_specific_land_id-identifier}

**Game versions:** All  
**Mutually exclusive with:** [set\_place\_for\_every\_player](#set_place_for_every_player)  
**Arguments:** 

* **Identifier** \- number (min \-11)

Place the object(s) on each land of the specified identifier.  IDs are set in [\<LAND\_GENERATION\>](#\<land_generation\>) by using the [land\_id](#land_id-identifier) attribute.

* Objects will only be placed where they are not separated from the origin of their land by a terrain they are restricted on, unless [ignore\_terrain\_restrictions](#ignore_terrain_restrictions) is used.  
  * Even though road terrains are restricted for resources, they do not form a separation the way other terrains do.  
  * If [avoid\_other\_land\_zones](#avoid_other_land_zones-distance) is specified, the object will only be placed on tiles belonging to this land.  
* If multiple lands have the same ID, the object(s) will be placed on all relevant lands.  
* A value of \-11 (or \-12 in UP/HD/AoC) will place the object at a random position on the map. Smaller values will not place the object at all.

**Example:** Create a tiny snowy land and place a gold mine on it.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
	terrain\_type DIRT  
	land\_percent 0  
}  
create\_land {  
terrain\_type SNOW  
land\_percent 0  
land\_id 13  
land\_position 50 50  
}  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
place\_on\_specific\_land\_id 13  
find\_closest  
}

### **avoid\_other\_land\_zones  Distance** {#avoid_other_land_zones-distance}

**Game versions:** DE only  
**Requires:** [set\_place\_for\_every\_player](#set_place_for_every_player) or [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier)  
**Arguments:** 

* **Distance** \- number (default: no avoidance)

An object will only be placed on tiles belonging to the land that it is referenced to, and will avoid the edges of that land by the specified distance.

* If this command is NOT specified, then objects may be placed outside of their referenced land.  
* Even if 0 or a negative value is specified, this attribute will still force objects to stay on the land, so do not use it at all if you want objects to be placed beyond the borders of the land.

**Example:** Place gold on a specific desert land, while preventing it from being close to the edges of the land.  
create\_land {  
    terrain\_type DESERT   
    land\_percent 10  
    land\_id 1  
}  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {   
    place\_on\_specific\_land\_id 1  
    set\_gaia\_object\_only  
    number\_of\_objects 999  
    avoid\_other\_land\_zones 4  
}

### **generate\_for\_first\_land\_only** {#generate_for_first_land_only}

**Game versions:** DE only  
**Requires:** [set\_place\_for\_every\_player](#set_place_for_every_player) or [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier)

If there are multiple [create\_player\_lands](#create_player_lands-{-attributes-}) commands or multiple lands sharing a [land\_id](#land_id-identifier), this object will only be placed on the first applicable land, instead of on all of them.

**Example:** Generate two lands for each player and give each player a house on both of them but a king only on one of them.  
\<LAND\_GENERATION\>  
base\_terrain WATER  
create\_player\_lands {  
    land\_percent 10  
}  
create\_player\_lands {  
    land\_percent 10  
}  
\<OBJECTS\_GENERATION\>  
create\_object HOUSE {  
    set\_place\_for\_every\_player  
}  
create\_object KING {  
    set\_place\_for\_every\_player  
    generate\_for\_first\_land\_only  
}

### **set\_gaia\_object\_only** {#set_gaia_object_only}

**Game versions:** All

Use with [set\_place\_for\_every\_player](#set_place_for_every_player) to place gaia (neutral) objects on a per-player basis.  Must be used when placing player's gold/stone/berries/deer/boar.

* Can be used for controllable objects (for example, sheep)  
* Units and buildings will permanently join the player who first finds them, unless [set\_gaia\_unconvertible](#set_gaia_unconvertible) is also specified.  
* Gaia building architectural style can be changed with [set\_gaia\_civilization](#set_gaia_civilization-civnumber)

**Example:** Give every player four gaia sheep close to their starting town.   
\<OBJECTS\_GENERATION\>  
create\_object SHEEP {  
number\_of\_objects 4  
set\_loose\_grouping  
set\_gaia\_object\_only  
set\_place\_for\_every\_player  
min\_distance\_to\_players 7  
max\_distance\_to\_players 8  
}

### **set\_gaia\_unconvertible** {#set_gaia_unconvertible}

**Game versions:** DE only  
**Requires:** [set\_gaia\_object\_only](#set_gaia_object_only)  
**Mutually exclusive with:** [set\_building\_captureable](#set_building_capturable)

Use with any gaia object to make that object unrescuable by players and hostile towards them.

* Must be used **after** [set\_gaia\_object\_only](#set_gaia_object_only)  
* Note that gaia military units will act as if they were on defensive stance \- attacking anything that enters their search radius and retreating if you run away.  
* Does not work when testing from the scenario editor.  
* Unrescuable status does not apply to [second\_object](#second_object-objecttype)  
* Certain objects are always convertible (ie. monuments) or buggy (town centers, gates).  
* Gaia markets lose functionality, and cannot be traded with.  
  * Use object 1646 to give gaia an indestructible market for players to trade with.  
* Villagers will repair gaia buildings, rather than attack them.

**Example:** Decorate the map with unrescuable gaia pyramids.  
\<OBJECTS\_GENERATION\>  
create\_object PYRAMID {  
number\_of\_objects 3  
set\_gaia\_object\_only  
set\_gaia\_unconvertible  
make\_indestructible  
}

### **set\_building\_capturable** {#set_building_capturable}

**Game versions:** DE only  
**Mutually exclusive with:** [set\_gaia\_unconverible](#set_gaia_unconvertible)

Used to make a building switch control to whoever most recently has units nearby.

* Has no effect on units or other non-building objects.  
* Can be used for buildings that start under gaia control or under player control.  
* Capturable buildings cannot be deleted.  
* Capturable buildings can be destroyed (unless [make\_indestructible](#make_indestructible) is used).


**Example:** Place an outpost on the map that will convert to the control of whoever is currently nearby.  
\<OBJECTS\_GENERATION\>  
create\_object OUTPOST {  
    set\_gaia\_object\_only  
    make\_indestructible  
    set\_building\_capturable  
}

### **make\_indestructible** {#make_indestructible}

**Game versions:** DE only

Make a building indestructible.  The building receives 9999 HP, 1000/1000 armor, and cannot be attacked, damaged or deleted.

* Has no effect on units or other non-building objects.  
* Can be used to make neutral gaia markets, docks, or whole cities that cannot be attacked.  
* BUG: will cause the game to crash when attempting to do "test map" from the scenario editor.

**Example:** Make the starting town center indestructible.  (Note that this will mean that players cannot be defeated)  
create\_object TOWN\_CENTER {  
set\_place\_for\_every\_player  
max\_distance\_to\_players 0  
make\_indestructible  
}

### **min\_distance\_to\_players  Distance** {#min_distance_to_players-distance}

### **max\_distance\_to\_players  Distance** {#max_distance_to_players-distance}

**Game versions:** All  
**Arguments:**

* **Distance** \- number (default: no limits)  
  * If max is negative, no limits apply  
  * If min exceeds max, no objects are placed

Minimum and maximum distance (in tiles) from the origin of player lands, that the object can be placed.

* It is not necessary to specify both attributes.  
* Distances are a square, not a circle, unless [set\_circular\_placement](#set_circular_placement) is specified.  
* If the objects are grouped, distance refers to the center of the group, not the individual group members.  
* When used with [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier), distances refer to that specific land.  
* When used without [set\_place\_for\_every\_player](#set_place_for_every_player) or [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier), maximum distance has no effect.  
* ~~BUG (DE): When used with [set\_place\_for\_every\_player](#set_place_for_every_player) or [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier), **minimum distance applies to ALL lands, not just player lands** (or the specific ID).  If your map has too many non-player lands to effectively use min\_distance\_to\_players, an alternative is to create an [actor\_area](#actor_area-identifier) of the desired radius (or several of different radii) on the player lands and then have the objects avoid that actor area.~~**FIXED in April 2025\!**  
* BUG:  If distances are very constrained (ie. min=max), objects are noticeably biased towards being placed in the west (ie. starting villagers).  
* BUG (pre-DE): minimum distance ALWAYS applies to ALL lands.

**Example:** Place the starting scout at a distance of 7-9 tiles.  
\<OBJECTS\_GENERATION\>  
create\_object SCOUT {  
set\_place\_for\_every\_player  
min\_distance\_to\_players 7  
max\_distance\_to\_players 9  
}

### **set\_circular\_placement** {#set_circular_placement}

**Game versions:** DE only

Changes [min\_distance\_to\_players](#min_distance_to_players-distance) and [max\_distance\_to\_players](#max_distance_to_players-distance) to use the circular (Euclidean) distance, rather than a square radius.  This prevents resources on the diagonal from being very far away.

* This probably should be used for most player objects to improve resource spawns, unless walls are present (since walls are traditionally square).  
* Additionally, if used for a group of objects with [set\_loose\_grouping](#set_loose_grouping), the area of [group\_placement\_radius](#group_placement_radius-radius) will be a circle instead of a square.  
* BUG(?): if used with [place\_on\_on\_specific\_land\_id](#place_on_specific_land_id-identifier) then [min\_distance\_to\_players](#min_distance_to_players-distance) does not work.

**Example:** Use circular placement on the distances for player sheep spawns.  
\<OBJECTS\_GENERATION\>  
create\_object SHEEP {  
number\_of\_objects 2  
number\_of\_groups 2  
set\_gaia\_object\_only  
set\_place\_for\_every\_player  
min\_distance\_to\_players 18  
max\_distance\_to\_players 23  
set\_circular\_placement  
}

### **terrain\_to\_place\_on  TerrainType** {#terrain_to_place_on-terraintype}

**Game versions:** All  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: any valid terrain)

The object(s) will only be placed on the specified terrain.

**Example:** Place decorative rocks on a central desert.  
\<LAND\_GENERATION\>  
create\_land {  
terrain\_type DESERT  
number\_of\_tiles 500  
land\_position 50 50  
}  
\<OBJECTS\_GENERATION\>  
create\_object ROCK {  
number\_of\_objects 300  
terrain\_to\_place\_on DESERT  
}

### **layer\_to\_place\_on  TerrainType** {#layer_to_place_on-terraintype}

**Game versions:** DE only  
**Arguments:**

* **TerrainType** \- terrain constant (see: [Terrains](#terrains)) (default: any layer)

The object(s) will only be placed on the specified layering terrain.

* Works for [terrain\_mask](#terrain_mask-layer) 1, but not when set to 2\.  In that case you must use [terrain\_to\_place\_on](#terrain_to_place_on-terraintype) instead, because the layer has become the main terrain.  
* If used together with [terrain\_to\_place\_on](#terrain_to_place_on-terraintype), the object(s) will be placed only where both the base terrain and the layer apply.

**Example:** Place rocks on a small patch of layered snow within a larger desert area.  
\<LAND\_GENERATION\>  
create\_land {  
terrain\_type DESERT  
number\_of\_tiles 500  
land\_position 50 50  
}  
\<TERRAIN\_GENERATION\>  
create\_terrain SNOW {  
    base\_terrain DESERT  
    number\_of\_tiles 20  
    terrain\_mask 1  
}  
\<OBJECTS\_GENERATION\>  
create\_object ROCK {  
number\_of\_objects 300  
layer\_to\_place\_on DESERT  
}

### **ignore\_terrain\_restrictions** {#ignore_terrain_restrictions}

**Game versions:** DE only  
**Requires:** [set\_place\_for\_every\_player](#set_place_for_every_player) or [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier)

Objects can be placed on terrains they are normally restricted from, and these terrains no longer constitute a border on their placement.  Must be used with [set\_place\_for\_every\_player](#set_place_for_every_player) or [set\_place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier).

* Can be used in combination with [terrain\_to\_place\_on](#terrain_to_place_on-terraintype)  
* You can instead modify ATTR\_TERRAIN\_ID with [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) to change the terrain restrictions of any object, or use [second\_object](#second_object-objecttype) with a placeholder.

**Example:** Place salmon on the land near each player's town center.  (Fish are can normally only be placed on water terrains)  
create\_object SALMON {  
number\_of\_objects 4  
set\_place\_for\_every\_player  
min\_distance\_to\_players 3  
set\_gaia\_object\_only  
find\_closest  
ignore\_terrain\_restrictions  
}

### **max\_distance\_to\_other\_zones  Distance** {#max_distance_to_other_zones-distance}

**Game versions:** All  
**Arguments:**

* **Distance** \- number (default: 0\)

Minimum (NOT maximum) distance, in tiles, that objects will stay away from terrains that they are restricted from being placed on.

* Useful for keeping resources away from coastlines, or deep fish away from beaches.  
* If the objects are grouped, distance refers to the center of the group, not the individual members.  
* Does not apply to road terrains, even though resources cannot be placed on them.  
* Useless for objects without any terrain restrictions.  
* For large values, some objects may not respect the specified distance all of the time.

**Example:** Place a central lake and then fill the map with gold that avoids being close to water.  
\<LAND\_GENERATION\>  
create\_land {  
terrain\_type WATER  
number\_of\_tiles 500  
land\_position 50 50  
}  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
number\_of\_groups 9000  
set\_gaia\_object\_only  
max\_distance\_to\_other\_zones 5  
}

### **place\_on\_forest\_zone** {#place_on_forest_zone}

**Game versions:** DE only  
**Mutually exclusive with:** [avoid\_forest\_zone](#avoid_forest_zone-distance)  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)

Place objects only on, and directly next to, tiles with trees on them (including straggler trees and scenario editor trees).

**Example:** Place sheep all along the edge of forests.  
\<OBJECTS\_GENERATION\>  
create\_object SHEEP {  
number\_of\_objects 99999  
place\_on\_forest\_zone  
}

### **avoid\_forest\_zone  Distance** {#avoid_forest_zone-distance}

**Game versions:** DE only  
**Mutually exclusive with:** [place\_on\_forest\_zone](#place_on_forest_zone)  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)  
**Arguments:**

* **Distance** \- number (default: no avoidance)  
  * Defaults to 1 if you specify the argument but omit the distance.

Objects will stay the specified number of tiles away from any trees (including straggler trees and scenario editor trees)

* Used to keep resources away from forests.  
* Note that the forest trees themselves are being avoided, so for sparse forests (especially baobab) larger distances may be necessary.  
* If the objects are grouped, distance will apply to the individual group members.

**Example:** Fill the map with gold, except for the areas near trees.  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
number\_of\_groups 99999  
avoid\_forest\_zone 3  
}

### **avoid\_cliff\_zone  Distance** {#avoid_cliff_zone-distance}

**Game versions:** DE only  
**Arguments:**

* **Distance** \- number (default: no avoidance)  
  * Defaults to 1 if you specify the argument but omit the distance.

Objects will stay the specified number of tiles away from cliffs.  Note that because of the size of the cliff objects, you need to specify at least a distance of 2 to actually create a gap between the cliffs and the object(s).

* Useful for preventing inaccessible resources.  
* If the objects are grouped, distance will apply to the individual group members.

**Example:** Fill the map with stone that stays 3 tiles away from cliffs.  
\<CLIFF\_GENERATION\>  
\<OBJECTS\_GENERATION\>  
create\_object STONE {  
number\_of\_groups 99999  
avoid\_cliff\_zone 4  
}

### **min\_distance\_to\_map\_edge  Distance** {#min_distance_to_map_edge-distance}

**Game versions:** DE only  
**Arguments:**

* **Distance** \- number (default: 0\)

Minimum distance, in tiles, that objects will stay away from the edge of the map.

* If the objects are grouped, distance refers to the center of the group, not the individual members.

**Example:** Ensure that relics stay at least 10 tiles from the edge of the map.  
\<OBJECTS\_GENERATION\>  
create\_object RELIC {  
set\_gaia\_object\_only  
number\_of\_objects 500  
min\_distance\_to\_map\_edge 10  
}

### **min\_distance\_group\_placement  Distance** {#min_distance_group_placement-distance}

**Game versions:** All  
**Arguments:**

* **Distance** \- number (default: 0\)

Minimum distance, in tiles, that individual objects of the same [create\_object](#create_object-objecttype-{-attributes-}) command, and ALL future objects, must stay away from each object.

* Best used with small values, to keep different resources from being directly next to each other.  
* To scatter objects from the same command far away from each other, use [temp\_min\_distance\_group\_placement](#temp_min_distance_group_placement-distance)   
* If the objects are grouped, distance refers to the center of the group, not the individual members.

**Example:** Give each player two sets of forages and make them avoid each other by 4 tiles, and keep all future objects 4 tiles away.  
\<OBJECTS\_GENERATION\>  
create\_object FORAGE {  
number\_of\_objects 7  
number\_of\_groups 2  
set\_tight\_grouping  
set\_place\_for\_every\_player  
set\_gaia\_object\_only  
min\_distance\_to\_players 8  
max\_distance\_to\_players 10  
min\_distance\_group\_placement 4  
}

### **temp\_min\_distance\_group\_placement  Distance** {#temp_min_distance_group_placement-distance}

**Game versions:** All  
**Arguments:**

* **Distance** \- number (default: 0\)

Like [min\_distance\_group\_placement](#min_distance_group_placement-distance), but only applies to the current [create\_object](#create_object-objecttype-{-attributes-}) command \- future objects are unaffected.

* Useful for scattering objects, for example neutral resources and relics.  
* Can be used together with [min\_distance\_group\_placement](#min_distance_group_placement-distance)  
* If the objects are grouped, distance refers to the center of the group, not the individual members.

**Example:** Scatter neutral gold evenly across the map.  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
number\_of\_groups 9320  
number\_of\_objects 4  
set\_gaia\_object\_only  
set\_tight\_grouping  
min\_distance\_group\_placement 4  
temp\_min\_distance\_group\_placement 46  
}

### **find\_closest** {#find_closest}

**Game versions:** DE only  
**Requires:** [set\_place\_for\_every\_player](#set_place_for_every_player) or [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier)  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)

Place the object on the closest free tile to the center of the land, taking into consideration all other constraints.

* IMPORTANT: find\_closest uses the circular (Euclidean) distance, while all other distance constraints (ie. [min\_distance\_to\_players](#min_distance_to_players-distance)) use a square distance by default.  
  * As a result, using both find\_closest and [min\_distance\_to\_players](#min_distance_to_players-distance) (without further constraints) will often place objects at 90° to each other because the corners of the square are further from the center than the edges.  Use [set\_circular\_placement](#set_circular_placement) combined with [enable\_tile\_shuffling](#enable_tile_shuffling) to solve this issue.  
* Bug: When using find\_closest in reference to a land origin, previously that would place the object directly on the origin (assuming no other restrictions), but now it places it one tile away.  Use [max\_distance\_to\_players](#max_distance_to_players-distance) 0 if you need the object right on the origin.

**Example:** Give each player a fishing ship on the closest free water tile.  
\<OBJECTS\_GENERATION\>  
create\_object FISHING\_SHIP {  
set\_place\_for\_every\_player  
ignore\_terrain\_restrictions  
terrain\_to\_place\_on WATER  
find\_closest  
}

### **find\_closest\_to\_map\_center** {#find_closest_to_map_center}

**Game versions:** DE only  
**Requires:** [set\_place\_for\_every\_player](#set_place_for_every_player) or [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier)

Place the object on the closest free tile to the center of the map, taking into consideration all other constraints.

* Overridden by [find\_closest](#find_closest)  
* Bug: When using find\_closest\_to\_map\_center for loosely grouped objects, some group members may fail to spawn if the closest free area is too small.  [Detailed bug description](https://forums.ageofempires.com/t/usage-of-find-closest-and-set-loose-grouping-in-map-scripts/221258)

**Example:** Place a boar in the map center for each player.  
\<OBJECTS\_GENERATION\>  
create\_object BOAR {  
set\_place\_for\_every\_player  
set\_gaia\_object\_only  
find\_closest\_to\_map\_center  
}

### **find\_closest\_to\_map\_edge** {#find_closest_to_map_edge}

**Game versions:** DE only  
**Requires:** [set\_place\_for\_every\_player](#set_place_for_every_player) or [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier)

Place the object on the closest free tile to the edge of the map, taking into consideration all other constraints.

* Overridden by [find\_closest](#find_closest) and [find\_closest\_to\_map\_center](#find_closest_to_map_center)  
* Bug: When using find\_closest\_to\_map\_edge for loosely grouped objects, some group members may fail to spawn if the closest free area is too small.  [Detailed bug description](https://forums.ageofempires.com/t/usage-of-find-closest-and-set-loose-grouping-in-map-scripts/221258)

**Example:** Place a relic on the map edge for each player.  
\<OBJECTS\_GENERATION\>  
create\_object RELIC {  
set\_place\_for\_every\_player  
set\_gaia\_object\_only  
find\_closest\_to\_map\_edge  
}

### **enable\_tile\_shuffling** {#enable_tile_shuffling}

**Game versions:** DE only

Increases randomness of object positions by shuffling the list of candidate tiles rather than just using the first entry.

* When using both [find\_closest](#find_closest) and [set\_circular\_placement](#set_circular_placement), add this attribute to prevent objects from being in predictable positions.  
* Does not prevent the bias towards the west when [min\_distance\_to\_players](#max_distance_to_players-distance) and [max\_distance\_to\_players](#max_distance_to_players-distance) are close or equal.  
* Should NOT be used when attempting to place objects in a specific precise location (i.e. placing herdables or villagers under the town center.)

**Example:** Create 4 individual gold mines randomly positioned in a circle around players, with no bias towards any position.  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
set\_place\_for\_every\_player  
set\_gaia\_object\_only  
number\_of\_objects 4  
min\_distance\_to\_players 12  
set\_circular\_placement  
find\_closest  
enable\_tile\_shuffling  
}

### **require\_path Deviation** {#require_path-deviation}

**Game versions:** DE only  
**Requires:** [set\_place\_for\_every\_player](#set_place_for_every_player) or [place\_on\_specific\_land\_id](#place_on_specific_land_id-identifier)  
**Arguments:**

* **Deviation** \- number (default: 0\)  
  * 0 \= indirect paths allowed  
  * 1 \= only direct paths  
  * \>1 \= more deviation from the direct path allowed

Objects with this attribute must have a path to the origin of their associated land.  Use this attribute to prevent player resources from being trapped in or behind forests.

* No argument, or a value of 0 imposes no further restrictions beyond preventing a completely inaccessible location.  
* An argument of 1 means that the object must additionally have a mostly direct path to the origin.  
* Larger values allow paths that are less direct. Maximum effective value depends on how constricted the path is.  
* Walls (and gates) count as obstructing a path, so this attribute should not be used for objects outside of a player's walls on walled maps.  
* For grouped objects, only applies to the first object of a group (which means that some members of loose groups may not have a path)

**Example:** Make sure a player boar isn't located behind nearby woodlines.  
\<OBJECTS\_GENERATION\>  
create\_object BOAR {  
	set\_place\_for\_every\_player  
	set\_gaia\_object\_only  
	require\_path 1  
	min\_distance\_to\_players 16  
	max\_distance\_to\_players 22  
}

### **force\_placement** {#force_placement}

**Game versions:** DE only  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)

Allows multiple objects to be placed on the same tile at once, if necessary.  Normally, objects are placed one per tile, and if the tiles run out, no more objects are placed.  With force\_placement active, when tiles run out, the remaining objects are placed on the corners of tiles, and then on top of each other.

* Only works for objects that can overlap on the same tile (ie. units, but not buildings)  
* Disabled when using [set\_loose\_grouping](#set_loose_grouping)

**Example:** Place 50 sheep in the 1-tile radius surrounding a starting outpost.  
\<OBJECTS\_GENERATION\>  
create\_object OUTPOST {  
set\_place\_for\_every\_player  
max\_distance\_to\_players 0  
}  
create\_object SHEEP {  
number\_of\_objects 50  
set\_place\_for\_every\_player  
max\_distance\_to\_players 1  
force\_placement  
}

### **actor\_area  Identifier** {#actor_area-identifier}

**Game versions:** DE only  
**See also:** [create\_actor\_area](#create_actor_area-x-y-identifier-radius)  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)  
**Arguments:**

* **Identifier** \- number (default: 0 \- no actor area) 

Specifies a numerical identifier which can be referred to in future objects with [avoid\_actor\_area](#avoid_actor_area-identifier) or [actor\_area\_to\_place\_in](#actor_area_to_place_in-identifier)

**Example:** Spawn a wolf next to each relic.  
\<OBJECTS\_GENERATION\>  
create\_object RELIC {  
number\_of\_objects 5  
set\_gaia\_object\_only  
temp\_min\_distance\_group\_placement 35  
actor\_area 1234  
}  
create\_object WOLF {  
number\_of\_objects 9320  
set\_gaia\_object\_only  
actor\_area\_to\_place\_in 1234  
temp\_min\_distance\_group\_placement 25  
}

### **actor\_area\_radius  Radius** {#actor_area_radius-radius}

**Game versions:** DE only  
**Requires:** [actor\_area](#actor_area-identifier)  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)  
**Arguments:**

* **Radius** \- number (default: 1 \= 3x3 area)

Used with [actor\_area](#actor_area-identifier) to specify how large it should be.

* If you create several objects with the same actor\_area, all of them will share the radius of the first object successfully created.

**Example:** Give each player a mill with 7 deer in a 7-tile radius.  
\<OBJECTS\_GENERATION\>  
create\_object MILL {  
set\_place\_for\_every\_player  
min\_distance\_to\_players 16  
max\_distance\_to\_players 20  
actor\_area 61  
actor\_area\_radius 7  
}  
create\_object DEER {  
number\_of\_objects 7  
set\_place\_for\_every\_player  
set\_gaia\_object\_only  
actor\_area\_to\_place\_in 61  
}

### **override\_actor\_radius\_if\_required** {#override_actor_radius_if_required}

**Game versions:** DE only  
**Requires:** [actor\_area\_to\_place\_in](#actor_area_to_place_in-identifier)

Prevents buildings from overlapping when placed in an [actor\_area](#actor_area-identifier) with a radius that is too small to contain them, by expanding the valid placement area outwards.

* Used in the official maps for mills in Empire Wars to ensure they are placed properly when they become folwarks for the Poles civilization.  
* Does not seem to work on units.

**Example:** Place a barracks with the default actor\_area\_radius of 1, and then place a house adjacent, and prevent it from overlapping the barracks.  
\<OBJECTS\_GENERATION\>  
create\_object BARRACKS {  
    set\_place\_for\_every\_player  
    find\_closest  
    actor\_area 2  
}  
create\_object HOUSE {  
    set\_place\_for\_every\_player  
    actor\_area\_to\_place\_in 2  
    override\_actor\_radius\_if\_required  
}

### **actor\_area\_to\_place\_in  Identifier** {#actor_area_to_place_in-identifier}

**Game versions:** DE only  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)  
**Arguments:**

* **Identifier** \- number

Place the object only within the radius of the specified [actor\_area](#actor_area-identifier) or [create\_actor\_area](#create_actor_area-x-y-identifier-radius)

* The same object can only have one actor\_area\_to\_place\_in.  
* Different objects can be assigned to the same actor area.  
* Actor areas have some intricacies that can affect placement.  If you are having issues, follow these guidelines:  
  * **Do not place origin-referenced (either player or land id) objects in generic actor areas.**  
  * Placing generic objects into land id-referenced actor areas always works.  
  * Placing player objects into land id-referenced actor areas always works.  
  * **Only player objects should be placed into player-referenced actor areas.**  
  * When placing generic objects in generic actor areas, try to have the fewest create object commands possible between the actor area creation and the object to be placed in it.  
  * When none of the rules can be satisfied, inverse actor areas can be used as a failsafe.  
    

**Example:** Place a lumber camp on the nearest forest and place villagers there too.  
\<OBJECTS\_GENERATION\>  
create\_object LUMBER\_CAMP {  
set\_place\_for\_every\_player  
max\_distance\_to\_players 67  
place\_on\_forest\_zone  
find\_closest  
actor\_area 8  
actor\_area\_radius 4  
}  
create\_object VILLAGER {  
set\_place\_for\_every\_player  
number\_of\_objects 4  
actor\_area\_to\_place\_in 8  
place\_on\_forest\_zone  
find\_closest  
}

### **avoid\_actor\_area  Identifier** {#avoid_actor_area-identifier}

**Game versions:** DE only  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)  
**Arguments:**

* **Identifier** \- number

The object will avoid the specified [actor\_area](#actor_area-identifier) or [create\_actor\_area](#create_actor_area-x-y-identifier-radius)

* The same object can avoid multiple actor areas.  
* You can specify an [actor\_area](#actor_area-identifier) and then avoid that same actor area within the same [generate\_object](#create_object-objecttype-{-attributes-}) statement.  However, this only works with ungrouped objects, or those with [set\_loose\_grouping](#set_loose_grouping) 

**Example:** Place a barracks for empire wars but have it avoid various other objects that you already placed.  
\<OBJECTS\_GENERATION\>  
create\_object BARRACKS {  
set\_place\_for\_every\_player  
min\_distance\_to\_players 7  
max\_distance\_to\_players 9  
avoid\_actor\_area 94  
avoid\_actor\_area 40  
avoid\_actor\_area 8  
avoid\_actor\_area 9  
avoid\_actor\_area 99  
avoid\_actor\_area 171  
actor\_area 51  
actor\_area\_radius 5  
}

### **avoid\_all\_actor\_areas** {#avoid_all_actor_areas}

**Game versions:** DE only  
**External reference:** [Official DE Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features)

The object will avoid being placed within ANY existing [actor\_area](#actor_area-identifier) or [create\_actor\_area](#create_actor_area-x-y-identifier-radius)

**Example:** Place wolves that avoid all actor areas.  
\<OBJECTS\_GENERATION\>  
create\_object TOWN\_CENTER {  
set\_place\_for\_every\_player  
max\_distance\_to\_players 0  
actor\_area 100  
actor\_area\_radius 60  
}  
create\_object WOLF {  
number\_of\_objects 9320  
temp\_min\_distance\_group\_placement 52  
avoid\_all\_actor\_areas  
}

### **set\_facet FacetNumber** {#set_facet-facetnumber}

**Game versions:** DE only  
**Arguments:**

* **FacetNumber** \- number (default: 0 \- random facet)  
  * FacetNumber corresponds to the index \- 1 of the desired frame in the sprite.  
  * To get the first frame, pick a facet number below 0, or above the maximum for that object.

Choose which frame (of the sprite) of an object to generate.

* For units, this corresponds to the angle they are facing.  
* For other objects, this may correspond to alternative appearances.  
* Facets can be cycled by using the rotate feature in the scenario editor.  
* Frames can be viewed using external tools such as [SLX Studio](https://aok.heavengames.com/blacksmith/showfile.php?fileid=13179).

**Example:** Generate 10 jungle straggler trees that all look identical and have the appearance of frame n\_tree\_jungle\_x1\_031 (a large and small palm tree)  
create\_object JUNGLETREE {  
    number\_of\_objects 10  
    set\_facet 30  
}

### **match\_player\_civ** {#match_player_civ}

**Game versions:** [Star Wars Galactic Battlegrounds](https://store.steampowered.com/app/356500/STAR_WARS_Galactic_Battlegrounds_Saga/) only\!\!\!

Used to ensure that each faction gets their correct starting scout unit.

* With the exception of this attribute, SWGB uses the same commands and attributes that are available in AoC.  
* Usually used for the starting scout, but also works for other units such as unique units from the fortress.

## 

## **Global Syntax** {#global-syntax}

There are some additional pieces of syntax that can be used across all sections.

## **Comments** {#comments}

A comment is a piece of text that is ignored by the parser, but provides helpful information to someone looking at the code, such as yourself.

* Comments can be nested.  If you have a comment within a comment, the "sub comment" will not prematurely terminate the main comment, even if syntax highlighters indicate elsewise.  
* Make sure to always include a separator between the comment character and the comment text.  This is a common mistake, and many syntax highlighters will not properly recognize broken comments.  
* BUG (pre-DE): Comments within dead branches (see: [Conditionals](#heading-1) and [Random Code](#random-code)) are NOT ignored.  For more information, see this external article: [Parser Pitfalls](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42304,,365)  
* Comments cannot be used within [math expressions](#math-expressions).

**Examples:** Working comments  
/\* this is a comment \*/  
/\*  
this is a comment  
\*/  
/\* this is a  
multi-line comment  
\*/  
/\* /\* this is a nested \*/ comment \*/  
**Example:** Broken comments  
// this is NOT a comment  
\#this is NOT a comment  
\`\`\`this is NOT a comment\`\`\`  
/\*this is NOT a comment\*/  
/\*\*\* this is NOT a comment \*\*\*/  
/\* this comment never ends  
/\* this comment never ends\*/  
/\* this comment never ends \*/\*

## 

## **Including Other Files** {#including-other-files}

The standard maps include shared files for the resource generation.

* In AoC/UP this is found within the **gamedata\_x1.drs** file.  You can open the drs file with any text editor and look for the relevant part.  
* In vanilla HD you can find the **land\_resources.inc** file in the **gamedata\_x1** folder.  
* In DE you can find the **GeneratingObjects.inc** file in the **gamedata\_x2** folder.  Additionally you can find shared files for seasons, elevation, animals, water mixing, etc.

The file **random\_map.def** is always included, without having to specify it.  It contains all the predefined constants.  
**VERY IMPORTANT:**  Included rms files are NOT transferred in the lobby\!  This means:

* You CAN include any of the standard files that are part of the game, because other players will already have them in their directory.  
* You CANNOT include custom files, unless everyone in the lobby has the file.  So you can include custom files with full conversion mods, because all players will need to have the mod to be able to play in the first place.

### **\#include\_drs  Filename** {##include_drs-filename}

**Game versions:** HD/DE (in AoC it is used for the built-in maps, but doesn't seem to work for custom maps)  
**Arguments:**

* **Filename** \- name (or path and name)  
  * Valid file extensions are: rms, rms2, inc, def  
  * You can navigate to a parent directory with **../**  
  * If your path or filename contains spaces, you can surround it with quotation marks: "this is the/path to/example file name.rms"

Include a file located in the gamedata folder.

* If you include a file somewhere else, the file path must be relative to the gamedata folder.

**Example:** Include the DE seasons file, so that you can use it in your own script, without having to set up your own terrains.  
\#include\_drs F\_seasons.inc

**Example2:** Include that classic land and water resources file from AoC.  
\<OBJECTS\_GENERATION\>  
\#include\_drs land\_and\_water\_resources.inc

**Example3:** Make a custom version of blind random.  
start\_random  
percent\_chance 20	\#include\_drs Arabia.rms  
percent\_chance 20	\#include\_drs Baltic.rms  
percent\_chance 20	\#include\_drs Gold\_Rush.rms  
percent\_chance 20	\#include\_drs Islands.rms  
percent\_chance 20	\#include\_drs Team\_Islands.rms  
end\_random

### **\#includeXS  Filename** {##includexs-filename}

**Game versions:** DE only  
**External reference:** [.xs scripting in Age of Empires II: Definitive Edition](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/xs-scripting-in-age-of-empires-ii-definitive-edition), [XS Scripting For Beginners](https://ugc.aoe2.rocks/general/xs/)  
**Arguments:**

* **Filename** \- name (or path and name)  
  * Valid file extensions are: xs  
  * You can navigate to a parent directory with **../**  
  * BUG:  You cannot surround your path with quotation marks

Include an xs file, located in the xs folder.

* If you include a file somewhere else, the file path must be relative to the xs folder.  
* The path can also be relative to the xs folder in player profile, rather than to the xs folder in the main game directory.  
* Unlike included rms files, included XS files **DO** transfer automatically to players and spectators.  
  * BUG: They are not included with recorded games\!

**Examples:** [XS Scripting For Beginners](https://ugc.aoe2.rocks/general/xs/)

## 

## **Random Code** {#random-code}

Can be used just about anywhere to add an element of randomness to your script.

### **start\_random** {#start_random}

### **percent\_chance  %  Code** {#end_random}

### **end\_random** {#end_random}

**Game versions:** All  
**Arguments:** 

* **%** \- number (0-99)  
* **Code** \- anything

Specify a piece of code that has a defined chance of being chosen.

* If the total percentages add up to less than 99%, there is a chance that none of them get chosen.  
* If the total exceeds 99%, only the first 99% will have a chance of occurring.  
* Random constructs can encompass individual arguments, or even whole blocks of code.  
* They cannot be nested.  To achieve a non-integer chance, use a first random block to define (using [\#define](##define-conditionlabel)) which additional random block to run.  
* BUG: if the first branch is percent\_chance 0, it is still chosen occasionally.  Do not include a percent\_chance 0 as the first branch.  Also note that the 100th percent is never chosen.  
* BUG (AoC/HD/UP): Comments in dead branches are not ignored.  Do not include any random syntax (ie. end\_random) in such comments.  For more information, see this external article: [Parser Pitfalls](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42304,,365)

**Example:**  Place 5 or 6 or 7 gold mines with 6 being the most likely.  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
start\_random  
percent\_chance 30	number\_of\_objects 5  
percent\_chance 50	number\_of\_objects 6  
percent\_chance 20	number\_of\_objects 7  
end\_random  
}

**Example2:**  Have a 10% chance of placing 5 gold mines (and a 90% of not doing so)  
\<OBJECTS\_GENERATION\>  
start\_random  
percent\_chance 10  
create\_object GOLD {  
number\_of\_objects 5  
}  
end\_random

### **rnd(min,max)** {#rnd(min,max)}

**Game versions:** UP/DE  
**External reference:** [UserPatch Reference](http://userpatch.aiscripters.net/reference.html#)  
**Arguments:** 

* **min** \- number  
* **max** \- number

Randomize a numeric argument between min and max (inclusive).

* Make sure there are no spaces in the whole construct.  
* Make sure max exceeds min.  
* Cannot be used within [math expressions](#math-expressions).

**Example:**  Place 5 or 6 or 7 gold piles, and randomly change the amount of gold (it will be the same amount in all of them)  
\<OBJECTS\_GENERATION\>  
create\_object GOLD {  
number\_of\_objects rnd(5,7)  
resource\_delta rnd(-200,300)  
}

##  {#heading-1}

## **Conditionals** {#conditionals}

Conditionals are pieces of code that will be executed based on whether a specified condition is fulfilled.  The game has predefined most lobby settings as conditions.  Below is the full set of conditions available.

**Game modes:**  
DEATH\_MATCH  
REGICIDE  
CAPTURE\_THE\_RELIC		(HD/DE only)  
CAPTURE\_RELICS		(UP only)  
RANDOM\_MAP		(UP/DE only)  
TURBO\_RANDOM\_MAP		(UP/DE only) (game mode: random map \+ the "turbo mode" tickbox)  
KING\_OT\_HILL		(UP/DE only) (note that KING\_OF\_THE\_HILL is a [map type](#map-types), and is always true\!)  
WONDER\_RACE		(UP/DE only)  
DEFEND\_WONDER		(UP/DE only)  
EMPIRE\_WARS		(DE only)  
BATTLE\_ROYALE		(DE only)  
SUDDEN\_DEATH		(DE only)

**Map sizes (legacy):**  (see also: [Map Sizes](#map-sizes) for scaling and dimensions)  
TINY\_MAP    
SMALL\_MAP  
MEDIUM\_MAP  
LARGE\_MAP		(Normal \- 6 player)  
HUGE\_MAP		(Large \- 8 player)  
GIGANTIC\_MAP  
LUDIKRIS\_MAP

**Map sizes (modern):**  (DE only) (see also: [Map Sizes](#map-sizes) for scaling and dimensions)  
MAPSIZE\_MINI  
MAPSIZE\_TINY  
MAPSIZE\_SMALL  
MAPSIZE\_MEDIUM  
MAPSIZE\_NORMAL  
MAPSIZE\_LARGE  
MAPSIZE\_HUGE  
MAPSIZE\_GIANT  
MAPSIZE\_MASSIVE  
MAPSIZE\_ENORMOUS  
MAPSIZE\_COLOSSAL  
MAPSIZE\_INCREDIBLE  
MAPSIZE\_MONSTROUS  
MAPSIZE\_LUDICROUS

**Starting resources:**  
HIGH\_RESOURCES  
MEDIUM\_RESOURCES  
LOW\_RESOURCES		(same as default resources in AoE2; different in RoR)  
DEFAULT\_RESOURCES		(same as low resources)  
INFINITE\_RESOURCES		(DE only)  
RANDOM\_RESOURCES		(DE only)

**Starting age:**  (DE only)  
DARK\_AGE\_START  
FEUDAL\_AGE\_START  
CASTLE\_AGE\_START  
IMPERIAL\_AGE\_START  
POST\_IMPERIAL\_AGE\_START

**Additional lobby settings:**  
FIXED\_POSITIONS		(the "team together" tick box)  
TURBO\_MODE		(DE only)  
TEAM\_POSITIONS		**(**DE only)  
FULL\_TECH\_TREE		(DE only)  
AI\_PLAYERS		(DE only) (detect if AI players are present)  
SOLID\_FARMS		(DE only) (the "solid farms" tick box in AoE1)   
ANTIQUITY\_MODE	(DE only) (the "antiquity mode" checkbox in the lobby)

**Player count:**  (UP/DE only)  
1\_PLAYER\_GAME  
2\_PLAYER\_GAME  
3\_PLAYER\_GAME  
4\_PLAYER\_GAME  
5\_PLAYER\_GAME  
6\_PLAYER\_GAME  
7\_PLAYER\_GAME  
8\_PLAYER\_GAME

**Team count:**  (UP/DE only) (a team is only detected if at least 2 players are on the same team)  
0\_TEAM\_GAME  
1\_TEAM\_GAME  
2\_TEAM\_GAME  
3\_TEAM\_GAME  
4\_TEAM\_GAME

**Team size:**  (UP/DE only) (team number refers to lobby order, not the selected team number)  
TEAM0\_SIZE0  
TEAM0\_SIZE1  
TEAM0\_SIZE2  
TEAM0\_SIZE3  
TEAM0\_SIZE4  
TEAM0\_SIZE5  
TEAM0\_SIZE6  
TEAM0\_SIZE7  
TEAM0\_SIZE8  
TEAM1\_SIZE0  
TEAM1\_SIZE2  
TEAM1\_SIZE3  
TEAM1\_SIZE4  
TEAM1\_SIZE5  
TEAM1\_SIZE6  
TEAM1\_SIZE7  
TEAM1\_SIZE8  
TEAM2\_SIZE0  
TEAM2\_SIZE2  
TEAM2\_SIZE3  
TEAM2\_SIZE4  
TEAM2\_SIZE5  
TEAM2\_SIZE6  
TEAM3\_SIZE0  
TEAM3\_SIZE2  
TEAM3\_SIZE3  
TEAM3\_SIZE4  
TEAM4\_SIZE0  
TEAM4\_SIZE2

**Player-in-team:**  (UP/DE only) (note that player and team numbers refer to lobby order, not selected number)  
PLAYER1\_TEAM0  
PLAYER1\_TEAM1  
PLAYER1\_TEAM2  
PLAYER1\_TEAM3  
PLAYER1\_TEAM4  
PLAYER2\_TEAM0  
PLAYER2\_TEAM1  
PLAYER2\_TEAM2  
PLAYER2\_TEAM3  
PLAYER2\_TEAM4  
PLAYER3\_TEAM0  
PLAYER3\_TEAM1  
PLAYER3\_TEAM2  
PLAYER3\_TEAM3  
PLAYER3\_TEAM4  
PLAYER4\_TEAM0  
PLAYER4\_TEAM1  
PLAYER4\_TEAM2  
PLAYER4\_TEAM3  
PLAYER4\_TEAM4  
PLAYER5\_TEAM0  
PLAYER5\_TEAM1  
PLAYER5\_TEAM2  
PLAYER5\_TEAM3  
PLAYER5\_TEAM4  
PLAYER6\_TEAM0  
PLAYER6\_TEAM1  
PLAYER6\_TEAM2  
PLAYER6\_TEAM3  
PLAYER6\_TEAM4  
PLAYER7\_TEAM0  
PLAYER7\_TEAM1  
PLAYER7\_TEAM2  
PLAYER7\_TEAM3  
PLAYER7\_TEAM4  
PLAYER8\_TEAM0  
PLAYER8\_TEAM1  
PLAYER8\_TEAM2  
PLAYER8\_TEAM3  
PLAYER8\_TEAM4

**Game Versions:**  
UP\_AVAILABLE		(detect UP 1.4+)  
UP\_EXTENSION		(detect UP 1.5)  
DE\_AVAILABLE		(detect DE)  
DE\_GAME\_ROME		(detect DE running Return of Rome, ie. AOE1)  
DE\_GAME\_AGE2		(detect DE running regular AoE2)

You can detect other game versions, as well as total conversion mods by exploiting differences in the [predefined constants](#constant-reference) within random\_map.def of the respective game versions.  (See example in the next section).

### **if  ConditionLabel  Code** {#endif}

### **elseif  ConditionLabel  Code** {#endif}

### **else  Code** {#endif}

### **endif** {#endif}

**Game versions:** All  
**Arguments:** 

* **ConditionLabel** \- either a [predefined condition](#conditionals) or a [custom condition](##define-conditionlabel)  
* **Code** \- anything

Execute a piece of code if a condition is fulfilled, with the option of specifying alternative conditions and pieces of code to execute.

* **if** is required and will execute the code if the condition is true, and will stop checking further conditions.  
* **elseif** is optional, and will be evaluated if the previous condition(s) were not true.  If true, no further conditions are checked.  
  * elseif can be specified multiple times.  
* **else** is optional and will be executed if all other conditions fail.  
* **endif** is required to close a conditional 

* Can be used within commands or around whole blocks of code.  
* Conditionals can be nested.  
* BUG (AoC/HD): Comments in dead branches are not ignored.  Do not include any conditional syntax in such comments.  Be especially careful with "if" since it is easy to inadvertently type it in a comment\!  For more information, see this external article: [Parser Pitfalls](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42304,,365)

**Example:**  Manually scale relic count to map size.  
\<OBJECTS\_GENERATION\>  
create\_object RELIC {  
min\_distance\_to\_players 25  
if TINY\_MAP  
number\_of\_objects 5  
temp\_min\_distance\_group\_placement 35  
elseif SMALL\_MAP  
number\_of\_objects 5  
temp\_min\_distance\_group\_placement 38  
elseif MEDIUM\_MAP  
number\_of\_objects 5  
temp\_min\_distance\_group\_placement 38  
elseif LARGE\_MAP  
number\_of\_objects 7  
temp\_min\_distance\_group\_placement 48  
elseif HUGE\_MAP  
number\_of\_objects 8  
temp\_min\_distance\_group\_placement 52  
else  
number\_of\_objects 999  
temp\_min\_distance\_group\_placement 52  
endif  
}

**Example2:**  Replace the scout with a king when playing regicide.  
\<OBJECTS\_GENERATION\>  
if REGICIDE    create\_object KING  
else    create\_object SCOUT  
endif  
{  
    set\_place\_for\_every\_player  
    min\_distance\_to\_players 7  
    max\_distance\_to\_players 9  
}

**Example3:**  Set up a NOT conditional \- place a cow when "infinite resources" is not true.  
\<OBJECTS\_GENERATION\>  
if INFINITE\_RESOURCES  
else  
create\_object DLC\_COW {  
set\_place\_for\_every\_player  
find\_closest  
}  
endif

**Example4:**  Check for various game versions.  
if DE\_AVAILABLE  
elseif DLC\_TIGER /\* present only in HD+DLC and in WK \*/      
    if UP\_EXTENSION \#define WOLOLOKINGDOMS  
    else \#define HD\_DLC  
    endif      
elseif DLC\_COW \#define HD\_BASE /\* present in HD base random\_map.def \- even though it is a DLC object \*/     
elseif UP\_EXTENSION    
elseif UP\_AVAILABLE     
else \#define CONQUERORS\_CD /\* by process of elimination \*/      
endif

### **\#define  ConditionLabel** {##define-conditionlabel}

**Game versions:** All  
**Arguments:** 

* **ConditionLabel** \- text  
  * AoC/UP \- max length is 99 characters  
  * ANY characters are valid; convention is to use uppercase letters and underscores

Define your own condition labels, to refer to at a later point.

* Do not use any predefined constants.

**Example:**  Set up seasonal variations for the base terrain.  
start\_random  
    percent\_chance 20    \#define WINTER  
    percent\_chance 20    \#define AUTUMN  
end\_random  
\<LAND\_GENERATION\>  
if WINTER    base\_terrain SNOW  
elseif    AUTUMN    base\_terrain LEAVES  
else    base\_terrain DIRT3  
endif

## 

## **Constants** {#constants}

Everything in the game is represented internally by a numeric identifier.  A constant is a label that can be used to refer the random map parser to the right item.  Many useful objects and terrains have predefined constants (see: [Constant Reference](#constant-reference)). However, many objects and terrains also lack a predefined name.  In order to use them in your script, you must first assign a constant to the numeric id.

### **\#const  Constant  Identifier** {##const-constant-identifier}

**Game versions:** All  
**Arguments:** 

* **Constant** \- text  
  * AoC/UP \- max length is 99 characters  
  * ANY characters are valid; convention is to use uppercase letters and underscores  
* **Identifier** \- number (see: [Constant Reference](#constant-reference))  
  *  Maximum: 16777216 (2^24)

Assign a label of your choice to a numeric ID, to be able to use the terrain/object associated with that ID.

* This is required to use anything that is not predefined.  
* Items can have multiple constants assigned to them.  
* You cannot re-define a predefined name to a different ID.  
* DE: You **can** use \#const as a way to define a number. See [Math Expressions](#math-expressions). This WILL work:  
  * \#const NUM 10 …. number\_of\_objects NUM  
* Pre-DE: You **cannot** use \#const as a way to define a number. This will NOT work:  
  * \#const NUM 10 …. number\_of\_objects NUM  
* Constants are interpreted in context (ie. after [create\_object](#create_object-objecttype-{-attributes-}) the game will interpret it as an object, while after [create\_terrain](#create_terrain-terraintype-{-attributes-}) the game will interpret it as a terrain)  
  * WARNING: Constants without a proper context are interpreted as syntax.  For more information, see this external article: [Parser Pitfalls](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42304,,365)

**Example:**  Define mossy road so you can use it later.  
\#const ROAD\_FUNGUS 39

**Example2:**  Define and use variable constants depending on the season.  
start\_random  
percent\_chance 30 \#define WINTER  
percent\_chance 30 \#define AUTUMN  
end\_random  
if WINTER  
\#const LAND\_A 32 /\* snow \*/  
\#const BERRY\_TYPE 59 /\* berry bush \*/  
elseif AUTUMN  
\#const LAND\_A 5 /\* leaves \*/  
\#const BERRY\_TYPE 59 /\* berry bush \*/  
else  
\#const LAND\_A 3 /\* dirt 3 \*/  
\#const BERRY\_TYPE 1059 /\* orange bush \*/  
endif  
\<LAND\_GENERATION\>  
create\_player\_lands { terrain\_type LAND\_A }  
\<OBJECTS\_GENERATION\>  
create\_object BERRY\_TYPE {  
number\_of\_objects 5  
set\_place\_for\_every\_player  
set\_gaia\_object\_only  
find\_closest  
terrain\_to\_place\_on LAND\_A  
}

## **Math Expressions** {#math-expressions}

Math operations were added to DE in April 2025 and are not available in earlier versions of the game. Numbers can now be saved with [\#const](##const-constant-identifier), and constants will be interpreted as their numeric value when inside a math expression.  Addition, subtraction, multiplication and division can be performed.

* The following operators are known to be available: **\+ \- \* / %**  
* Operators require spaces.  
* Math must be contained within parentheses.  
* Numbers and constants must not have spaces to the bounding parentheses.  
* Operations are simply processed left to right.  
* Nesting with further parentheses is not possible.  
* Rounding (only) occurs once a float is passed to an attribute that only accepts integers.  
* 0.5 rounds up.  
* Pre-defined constants will be interpreted as numbers if inside the parentheses, or if used where numeric inputs are expected.  
* Once defined with [\#const](##const-constant-identifier), the constant cannot be re-defined or changed.  
* [rnd(min,max)](#rnd\(min,max\)) cannot be used inside an operation, but it can be used with [\#const](##const-constant-identifier).  
* Math expressions can be used almost anywhere a numeric input is accepted.  
* Negative numbers can be used.  
* Constants above 16777216 (2^24) are not stored accurately.  
* Dividing by 0 gives 0\.  Modulo 0 also gives 0\.  
* % (modulo) works by casting both operands to integer (basically a floor), performs the modulo operation, then casts the result back to float.  
* **inf** and **\-inf** are natively supported and can be used to floor a value by doing something like \#const VAL (5.9 % \-inf) /\*5 \*/ or \#const VAL (-5.9 % \-inf \+ 10\) /\*5 \*/  
* [Comments](#comments) cannot be used in math expressions.

**Example:** basic math  
\<OBJECTS\_GENERATION\>  
\#const A 2  
\#const B 3  
\#const RELIC\_COUNT (1 \+ 2\)	/\* 3 \*/  
\#const GOLD\_COUNT (B \* A)	/\* 6 \*/  
\#const STONE\_COUNT (GOLD\_COUNT \- RELIC\_COUNT \* 2 \+ 1 / 2\) /\* 3.5 \*/  
\#const RAND rnd(1,6)  
create\_object RELIC {  
	set\_gaia\_object\_only  
	number\_of\_objects RELIC\_COUNT  
}  
create\_object GOLD {  
	set\_gaia\_object\_only  
	number\_of\_objects (GOLD\_COUNT \+ (5 \+ 2)) /\* gives 8 because the (5 is not seen as a number \*/  
}  
create\_object STONE {  
	set\_gaia\_object\_only  
	number\_of\_objects (STONE\_COUNT \* 1.9) /\* 3.5\*1.8 \= 6.65 rounding to 7 because number\_of\_objects requires an integer \*/  
}  
create\_object FORAGE {  
	set\_gaia\_object\_only  
	number\_of\_objects (SKIRMISHER \- DIRT3) /\* 7-3 \= 4 \*/  
}  
create\_object HOUSE {  
	set\_place\_for\_every\_player  
	number\_of\_objects (RAND)	/\* parentheses optional here \*/  
}  
**Example2:** naming actor areas  
\<OBJECTS\_GENERATION\>  
\#const AA\_CENTER 1  
\#const AA\_CENTER\_RADIUS 12  
create\_actor\_area 50 50 AA\_CENTER AA\_CENTER\_RADIUS  
create\_object RELIC {   
    set\_gaia\_object\_only  
    number\_of\_objects 3  
    actor\_area\_to\_place\_in AA\_CENTER  
}  
**Example3:** Scale both the number of tiles and number of clumps of elevation  
\<ELEVATION\_GENERATION\>  
if MAPSIZE\_LUDICROUS \#const LENGTH 480  
elseif MAPSIZE\_MONSTROUS \#const LENGTH 400  
elseif MAPSIZE\_INCREDIBLE \#const LENGTH 360  
elseif MAPSIZE\_INCREDIBLE \#const LENGTH 360  
elseif MAPSIZE\_INCREDIBLE \#const LENGTH 360  
elseif MAPSIZE\_COLOSSAL	 \#const LENGTH 320  
elseif MAPSIZE\_ENORMOUS \#const LENGTH 300  
elseif MAPSIZE\_MASSIVE \#const LENGTH 276  
elseif MAPSIZE\_GIANT \#const LENGTH 252  
elseif MAPSIZE\_HUGE \#const LENGTH 240  
elseif MAPSIZE\_LARGE \#const LENGTH 220  
elseif MAPSIZE\_NORMAL \#const LENGTH 200  
elseif MAPSIZE\_MEDIUM \#const LENGTH 168  
elseif MAPSIZE\_SMALL \#const LENGTH 144  
elseif MAPSIZE\_TINY \#const LENGTH 120  
elseif MAPSIZE\_MINI	 \#const LENGTH 80  
endif  
create\_elevation 7 {  
	base\_terrain GRASS  
	set\_scale\_by\_size	/\* scales tile count \*/  
	number\_of\_tiles 1200  
	number\_of\_clumps (LENGTH \* 2 / 10\)  
	enable\_balanced\_elevation  
}

## **Map Sizes** {#map-sizes}

Scaling uses map area, not side length.  Scaling of elevation ([set\_scale\_by\_size](#set_scale_by_size) / [set\_scale\_by\_groups](#set_scale_by_groups)), terrains ([set\_scale\_by\_size](#set_scale_by_size-1) / [set\_scale\_by\_groups](#set_scale_by_groups-1)), and objects ([set\_scaling\_to\_map\_size](#set_scaling_to_map_size)) use a 100x100 \= 10000 tile reference.  This is smaller than the tiny map size.  Multiply your chosen number by the area ratio listed for a given map size to determine how many tiles/clumps/objects will be generated. 

* Note there are some legacy discrepancies regarding the naming of the sizes, particularly regarding normal, large, huge and giant (see table below).  
* When scaling to/by map size, the maximum number of objects/clumps/tiles you should use is 9320, otherwise the scaling will fail on Ludicrous size.  
* Map dimensions can be adjusted using [override\_map\_size](#override_map_size-sidelength), in which case any scaling will use the new map area.  
* As of March 2024, DE has added additional sizes.  These are accessible in the lobby and scenario editor to players who use the launch option MORE\_MAP\_SIZES  
  * New rms conditionals have been added for the new sizes as well as all existing sizes to standardize the nomenclature.  
  * Most maps will need updates if they are to fully function on the new sizes.  
  * The legacy RMS conditionals continue to work as expected, so there is no need to update maps unless support for the new sizes is desired.

| Size (in-game description) | Size (legacy) | Size (modern) | Dimensions | Area | Area ratio to 100x100 |
| :---- | :---- | :---- | :---- | :---- | :---- |
| Miniature (1 player)\* | \- | MAPSIZE\_MINI | 80x80 | 6400 | 0.6 |
| Tiny (2 player) | TINY\_MAP | MAPSIZE\_TINY | 120x120 | 14400 | 1.4 |
| Small (3 player) | SMALL\_MAP | MAPSIZE\_SMALL | 144x144 | 20736 | 2.1 |
| Medium (4 player) | MEDIUM\_MAP | MAPSIZE\_MEDIUM | 168x168 | 28224 | 2.8 |
| Normal (6 player) | LARGE\_MAP | MAPSIZE\_NORMAL | 200x200 | 40000 | 4.0 |
| Large (8 player) | HUGE\_MAP | MAPSIZE\_LARGE | 220x220 | 48400 | 4.8 |
| Huge | GIGANTIC\_MAP | MAPSIZE\_HUGE | 240x240 | 57600 | 5.8 |
| Giant\* | \- | MAPSIZE\_GIANT | 252x252 | 63504 | 6.4 |
| Massive\* | \- | MAPSIZE\_MASSIVE | 276x276 | 76176 | 7.6 |
| Enormous\* | \- | MAPSIZE\_ENORMOUS | 300x300 | 90000 | 9.0 |
| Colossal\* | \- | MAPSIZE\_COLOSSAL | 320x320 | 102400 | 10.2 |
| Incredible\* | \- | MAPSIZE\_INCREDIBLE | 360x360 | 129600 | 13.0 |
| Monstrous\* | \- | MAPSIZE\_MONSTROUS | 400x400 | 160000 | 16.0 |
| Ludicrous | LUDIKRIS\_MAP | MAPSIZE\_LUDICROUS | 480x480 | 230400 | 23.0 |

**\*** only selectable in game if the MORE\_MAP\_SIZES launch option has been used.

## **Walls** {#walls}

* When placing walls with [set\_place\_for\_every\_player](#set_place_for_every_player) it is not necessary to specify [number\_of\_objects](#number_of_objects-amount)   
* All that is needed is [min\_distance\_to\_players](#min_distance_to_players-distance) and [max\_distance\_to\_players](#max_distance_to_players-distance) \- set both of these to the same value to get square walls.  
  * Without [max\_distance\_to\_players](#max_distance_to_players-distance) walls will fail to generate  
  * If a radius is allowed to vary, the wall will preferentially attempt to link up with forests.  
  * BUG: If radius varies, the wall may have gaps next to vertical diagonal gates.  
* Gates are automatically placed on each segment.  
* Make sure to place at least one player object (normally the town center) first before the walls, otherwise the walls will be buggy and centered around the middle of the map.  
* Walls do not work properly if the players are completely separated by water.  
* Walls may not work properly if everyone is on the same team  
* Walls ignore [terrain\_to\_place\_on](#terrain_to_place_on-terraintype)  
* BUG: walls sometimes randomly have gaps when generating in the scenario editor.  This only occurs in the scenario editor.  
* The main wall types are:  
  * PALISADE\_WALL  
  * WALL, STONE\_WALL  
  * FORTIFIED\_WALL   
* Additional wall types are:  
  * DLC\_FORTIFIED\_PALISADE\_WALL (500 HP)  
  * (City Wall \- ID 320\) (3200 HP)  
  * (Aqueduct \- ID 231\) (1600 HP; does not take anti-building damage)  
  * DLC\_FENCE (only 1 HP)  
  * (Sea Wall \- ID 788\) (300 HP)  
  * (Fort Wall \- ID 2678\) (2500 HP)

**Example:** Place a stone wall around players with a radius of 15  
create\_object WALL {  
	set\_place\_for\_every\_player  
	min\_distance\_to\_players 15  
	max\_distance\_to\_players 15  
}

# 

# **Constant Reference** {#constant-reference}

All constants that are predefined by the game can be found in **random\_map.def**  
You can find that file in the same location as the standard maps.  That would be the gamedata\_x2 folder for DE/HD, and within the gamedata\_x1.drs file for AoC/WK.  random\_map.def is automatically included in all maps, so anything that is defined there can be used in your map, without first having to define it yourself.  It includes most of the common objects and many of the terrains.  
Anything not listed there must first be defined with [\#const](##const-constant-identifier) before you can use it.

## **Advanced Genie Editor** {#advanced-genie-editor}

Advanced Genie editor is a tool used to view and edit the gamedata file and to make data mods.  It is useful for random map scripting, because you can use it to view all the terrains and objects by ID and also look up their properties.

* In DE, you can find it in AoE2DE\\Tools\_Builds  
* Alternatively, you can also manually [download](http://aok.heavengames.com/blacksmith/showfile.php?fileid=11002) the most recent version.  
* A good external guide to using it can be found [HERE](https://aoe2de.com/mod-development-guide/)  
* And a good overview of the things you can modify [HERE](https://ageofempires.fandom.com/wiki/Genie_Editor)

![][image2]  
After setting up all your file paths properly, you should be able to load the gamedata file.  The amount of information you get can be overwhelming, so just head over to the **Terrains** tab or the **Units** tab.  The main thing that will be useful is the list on the left.  Unfortunately, in DE, the graphics will not be displayed, but in AoC/UP/HD you can see the graphics in a separate window.  Everything that you see listed is a thing that you can potentially use if you define it with [\#const](##const-constant-identifier)

![][image3]  
**The Units tab**![][image4]  
**The Terrains tab**

## 

## **Terrains** {#terrains}

I have created a spreadsheet detailing all the terrains, their graphics, and their names in the various scenario editors.  
[**AoE2 Terrains Spreadsheet**](https://docs.google.com/spreadsheets/d/1Fg4BM8dY0FoJ5yoQtL5S4f9LEcMIrYbH0skrFBnrS14/edit?usp=sharing)

* If a terrain lacks a predefined constant name, you must define one yourself (with [\#const](##const-constant-identifier)).  
* If you want to use non-standard beaches, check out this guide: [Custom Beaches](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42302,,all) or use [beach\_terrain](#beach_terrain-terraintype)  
* You can make custom forests by upgrading trees; check out this guide: [creating new forest-types using User-Patch](http://aok.heavengames.com/cgi-bin/aokcgi/display.cgi?action=ct&f=28,44447,,30)  
* You can generate unused or moddable terrains.  They make great placeholders but are otherwise not useful unless you are making a data mod or total conversion which adds additional terrain graphics.    
* Added ATTR\_TRAIN\_LOCATIONS\_ENTRY\_MOD and ATTR\_TRAIN\_LOCATIONS\_TOTAL\_NUM

### **Minimap Colors** {#minimap-colors}

Terrains use a limited set of colors on the minimap.  They are shown on the spreadsheet.

* Grass terrains (and snow terrains since AoC patch 1.0c) are green.  
* Dirt terrains and road terrains are light brown.  
* Beach terrains and desert terrains are an even lighter beige.  
* Forest terrains are dark green.  
* Water terrains are blue, with deeper water being a darker blue.  
* Ice terrains are very light blue.  
* Farms are an olive color.

**Minimap Color Design Theory**  
In order to design a visually appealing minimap, look carefully at any cosmetic terrain mixing.  Larger clumps of dirt or grass against a backdrop of the other color can look alright, but many small or irregularly-sized clumps may look cluttered and diminish visual clarity on the minimap.  
A useful approach on maps featuring [base\_elevation](#base_elevation-height) can be to highlight elevated areas and/or slopes with a different color (see Acropolis, Gold Rush, Golden Pit).  Remember that when using [terrain\_mask](#terrain_mask-layer) the terrain that is underneath will be the one that provides the properties (including the minimap color) to the final terrain mixture.

## **Objects** {#objects}

[**Definitive Constants List**](https://docs.google.com/spreadsheets/d/1llyn7FWKEtmss_WE-6hinMItpsV-h-6qsY8xBlkxUzw/edit#gid=193837369) \- the spreadsheet may have some typos.  Check out the sub sheets for a list of animals, trees and other resources.  
You can also check out this website: [https://halfon.aoe2.se/](https://halfon.aoe2.se/)  
Or use [Advanced Genie Editor](#advanced-genie-editor)

* Note that there are multiple versions of buildings (ie. for each age) \- only the default version (the one with the standard predefined constant) will actually be functional (ie. able to train units) in-game.  
* Note that in DE, everything with an ID originally in the 900s has been duplicated into the 1300s and you should use the new IDs instead because AIs need the 900s for object class IDs.

## **UserPatch Constants**

You can find the full list of UserPatch-specific constants in \\Reference\\Scripting\\UserPatchConst.rms within your [UserPatch](http://userpatch.aiscripters.net/guide.html#) install directory or [online HERE](http://userpatch.aiscripters.net/upc.rms.txt)  
Note that in vanilla UP, these constants must be manually defined (with [\#const](##const-constant-identifier)) before use, but they are predefined in DE (in the random\_map.def file) and WK.

* DE adds additional constants that were not present in UP and also no longer uses some constants that were present in UP.  The lists in the following sections are based on DE.  
* HD and CD versions of the game do not natively support any of these (unless running UP).

## **Effect Constants** {#effect-constants}

Effect constants are used by [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and [effect percent](#effect_percent-effecttype-type-attributetype-%) to modify various things in the gamedata.

* Gaia effects will apply only to gaia, and not to player objects.  
  * When using [set\_gaia\_civilization](#set_gaia_civilization-civnumber), gaia effects will **no longer function** on objects that can be player-controlled.

SET\_ATTRIBUTE   	 /\* Type: Attribute Const \*/  
ADD\_ATTRIBUTE   	 /\* Type: Attribute Const \*/  
MUL\_ATTRIBUTE   	 /\* Type: Attribute Const \*/  
MOD\_RESOURCE   	 /\* Type: ATTR\_SET or ATTR\_ADD \*/  
MUL\_RESOURCE   	 /\* Type: ATTR\_DISABLE \*/  
SET\_TECH\_COST   	 /\* Type: ResourceAmount const \*/  
ADD\_TECH\_COST   	 /\* Type: ResourceAmount const \*/  
MOD\_TECH\_TIME   	 /\* Type: ATTR\_SET or ATTR\_ADD \*/  
ENABLE\_OBJECT   	 /\* Type: ATTR\_DISABLE or ATTR\_ENABLE, Value: 0 \*/  
UPGRADE\_UNIT   	 /\* Type: UnitId, Value: 0 \*/  
DISABLE\_TECH   	 /\* Type: ATTR\_DISABLE, Value: TechId \*/  
SPAWN\_UNIT		/\* Type: BuildingId, Item: UnitId, Value: 0 \*/  
MODIFY\_TECH   	 /\* Type: ModifyTech const \*/  
SET\_PLAYER\_DATA   	 /\* Type: ATTR\_SET \*/

GAIA\_SET\_ATTRIBUTE  
GAIA\_ADD\_ATTRIBUTE  
GAIA\_MUL\_ATTRIBUTE  
GAIA\_MOD\_RESOURCE  
GAIA\_MUL\_RESOURCE  
GAIA\_SET\_TECH\_COST  
GAIA\_ADD\_TECH\_COST  
GAIA\_MOD\_TECH\_TIME  
GAIA\_ENABLE\_OBJECT  
GAIA\_UPGRADE\_UNIT  
GAIA\_DISABLE\_TECH  
GAIA\_SPAWN\_UNIT  
GAIA\_MODIFY\_TECH  
GAIA\_SET\_PLAYER\_DATA

## **Effect Type Constants**

Attribute constants are used by [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and [effect percent](#effect_percent-effecttype-type-attributetype-%) to modify various things in the gamedata.

ATTR\_DISABLE  
ATTR\_ENABLE  
ATTR\_FORCE  
ATTR\_RESEARCH  
ATTR\_SET  
ATTR\_ADD

## **Attribute Constants** {#attribute-constants}

Attribute constants are used by [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and [effect percent](#effect_percent-effecttype-type-attributetype-%) to modify various object properties in the gamedata.  See this [User Generated Content Guide](https://ugc.aoe2.rocks/general/attributes/attributes/) or [UP 1.5 Effects & How to use them in Maps](https://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=4,44466,,30) or check in [Advanced Genie Editor](#advanced-genie-editor) for more details on what these attributes do.

ATTR\_HITPOINTS  
ATTR\_LINE\_OF\_SIGHT  
ATTR\_GARRISON\_CAPACITY  
ATTR\_RADIUS\_1   	 /\* unit size X \*/  
ATTR\_RADIUS\_2   	 /\* unit size Y \*/  
ATTR\_MOVE\_SPEED  
ATTR\_ROTATE\_SPEED  
ATTR\_ARMOR   	 /\* armor type\*(~~65536 or~~ **256**) \+ target value (see A.G.E.) \*/  
ATTR\_ATTACK   	 /\* attack type\*(~~65536 or~~ **256**) \+ target value (see A.G.E.) \*/  
ATTR\_RELOAD\_TIME  
ATTR\_ACCURACY\_PERCENT  
ATTR\_MAX\_RANGE  
ATTR\_WORK\_RATE  
ATTR\_RESOURCE\_CARRY   	 /\* carry capacity \*/  
ATTR\_BASE\_ARMOR  
ATTR\_PROJECTILE\_ID  
ATTR\_UPGRADE\_GRAPHIC   	 /\* graphics angle \*/  
ATTR\_PROJECTILE\_INTELLIGENCE  
ATTR\_MIN\_RANGE  
ATTR\_STORAGE\_VALUE   	 /\* population support, tree wood amount, decay time \*/  
ATTR\_BLAST\_RADIUS  
ATTR\_SEARCH\_RADIUS  
ATTR\_HIDDEN\_DAMAGE\_RESIST  
ATTR\_ICON\_ID  
ATTR\_STORAGE2\_VALUE  
ATTR\_STORAGE3\_VALUE  
ATTR\_FOG\_FLAG  
ATTR\_OCCLUSION\_MODE  
ATTR\_GARRISON\_TYPE  
ATTR\_RADIUS\_3   	 /\* unit size Z \*/  
ATTR\_CAN\_BE\_BUILT\_ON  
ATTR\_FOUNDATION\_TERRAIN  
ATTR\_HERO\_STATUS   	 /\* ADD\_ATTRIBUTE append flags \*/  
ATTR\_ATTACK\_DELAY   	 /\* ADD\_ATTRIBUTE enabled \*/  
ATTR\_TRAIN\_LOCATION  
ATTR\_TRAIN\_BUTTON  
ATTR\_BLAST\_LEVEL  
ATTR\_BLAST\_DEFENSE  
ATTR\_SHOWN\_ATTACK  
ATTR\_SHOWN\_RANGE  
ATTR\_SHOWN\_MELEE\_ARMOR  
ATTR\_SHOWN\_PIERCE\_ARMOR  
ATTR\_NAME\_ID  
ATTR\_CREATE\_SDESC\_ID  
ATTR\_TERRAIN\_ID  
ATTR\_TRAITS   	 /\* ADD\_ATTRIBUTE append flags \*/  
ATTR\_PIECE  
ATTR\_DEAD\_ID  
ATTR\_HOTKEY\_ID  
ATTR\_MAX\_CHARGE  
ATTR\_RECHARGE\_RATE  
ATTR\_CHARGE\_EVENT  
ATTR\_CHARGE\_TYPE  
ATTR\_COMBAT\_ABILITY  
ATTR\_ATTACK\_DISPERSION  
ATTR\_PROJECTILE2\_ID  
ATTR\_BLOOD\_ID  
ATTR\_HIT\_MODE  
ATTR\_VANISH\_MODE  
ATTR\_PROJECTILE\_ARC  
ATTR\_ATTACK\_GRAPHIC  
ATTR\_ATTACK2\_GRAPHIC  
ATTR\_STANDING\_GRAPHIC  
ATTR\_STANDING2\_GRAPHIC  
ATTR\_DYING\_GRAPHIC	  
ATTR\_UNDEAD\_GRAPHIC  
ATTR\_WALKING\_GRAPHIC  
ATTR\_RUNNING\_GRAPHIC  
ATTR\_SPECIAL\_GRAPHIC  
ATTR\_OBSTRUCTION\_TYPE  
ATTR\_BLOCKAGE\_CLASS  
ATTR\_SELECTION\_EFFECT  
ATTR\_SPECIAL\_ABILITY  
ATTR\_IDLE\_ATTACK\_GRAPHIC  
ATTR\_HERO\_GLOW\_GRAPHIC  
ATTR\_GARRISON\_GRAPHIC  
ATTR\_CONSTRUCTION\_GRAPHIC  
ATTR\_SNOW\_GRAPHIC  
ATTR\_DESTRUCTION\_GRAPHIC  
ATTR\_DESTRUCTION\_RUBBLE\_GRAPHIC  
ATTR\_RESEARCHING\_GRAPHIC  
ATTR\_RESEARCH\_COMPLETED\_GRAPHIC  
ATTR\_DAMAGE\_GRAPHIC  
ATTR\_SELECTION\_SOUND  
ATTR\_SELECTION\_SOUND\_EVENT  
ATTR\_DYING\_SOUND  
ATTR\_DYING\_SOUND\_EVENT  
ATTR\_TRAIN\_SOUND  
ATTR\_TRAIN\_SOUND\_EVENT  
ATTR\_DAMAGE\_SOUND  
ATTR\_DAMAGE\_SOUND\_EVENT  
ATTR\_RESOURCE\_COST  
ATTR\_CREATION\_TIME  
ATTR\_GARRISON\_ARROWS  
ATTR\_FOOD\_COST  
ATTR\_WOOD\_COST  
ATTR\_GOLD\_COST  
ATTR\_STONE\_COST  
ATTR\_MAX\_DUP\_MISSILES  
ATTR\_HEALING\_RATE  
ATTR\_REGENERATION\_RATE  
ATTR\_POPULATION   	 /\* population cost \*/  
ATTR\_MIN\_CONV\_MOD	/\* adds to the minimum time to convert the unit \*/  
ATTR\_MAX\_CONV\_MOD	/\* adds to the maximum time to convert the unit \*/  
ATTR\_CONV\_CHANCE\_MOD	/\* reduces the chance to convert the unit per conversion roll \*/  
ATTR\_FORMATION\_CATEGORY	/\* 0: not using formation, 1: mobile, 2: body, 3: ranged, 4: long ranged, 5: protected \*/  
ATTR\_AREA\_DAMAGE		/\* multiplier to the percentage of blast damage the non-directly targeted units receive if positive value, fixed number damage if negative \*/  
ATTR\_DAMAGE\_REFLECTION  
ATTR\_FRIENDLY\_FIRE\_DAMAGE  
ATTR\_REGENERATION\_HP\_PERCENT  
ATTR\_BUTTON\_ICON\_ID  
ATTR\_SHORT\_TOOLTIP\_ID  
ATTR\_EXTENDED\_TOOLTIP\_ID  
ATTR\_HOTKEY\_ACTION  
ATTR\_CHARGE\_PROJECTILE\_ID  
ATTR\_AVAILABLE\_FLAG  
ATTR\_DISABLED\_FLAG  
ATTR\_ATTACK\_PRIORITY  
ATTR\_INVULNERABILITY\_LEVEL  
ATTR\_GARRISON\_FIREPOWER  
ATTR\_COMMAND\_SOUND	/\* currently bugged, don't use it yet. \*/  
ATTR\_COMMAND\_SOUND\_EVENT	/\* currently bugged, don't use it yet. \*/  
ATTR\_MOVE\_SOUND	/\* currently bugged, don't use it yet. \*/  
ATTR\_MOVE\_SOUND\_EVENT	/\* currently bugged, don't use it yet. \*/  
ATTR\_CONSTRUCTION\_SOUND  
ATTR\_CONSTRUCTION\_SOUND\_EVENT  
ATTR\_TRANSFORM\_SOUND  
ATTR\_TRANSFORM\_SOUND\_EVENT  
ATTR\_RUN\_PATTERN  
ATTR\_INTERFACE\_KIND  
ATTR\_COMBAT\_LEVEL  
ATTR\_INTERACTION\_MODE  
ATTR\_MINIMAP\_MODE  
ATTR\_TRAILING\_UNIT  
ATTR\_TRAIL\_MODE  
ATTR\_TRAIL\_DENSITY  
ATTR\_PROJECTILE\_GRAPHIC\_DISPLACEMENT\_X  
ATTR\_PROJECTILE\_GRAPHIC\_DISPLACEMENT\_Y  
ATTR\_PROJECTILE\_GRAPHIC\_DISPLACEMENT\_Z  
ATTR\_PROJECTILE\_SPAWNING\_AREA\_WIDTH  
ATTR\_PROJECTILE\_SPAWNING\_AREA\_LENGTH  
ATTR\_PROJECTILE\_SPAWNING\_AREA\_RANDOMNESS  
ATTR\_DAMAGE\_GRAPHICS\_ENTRY\_MOD  
ATTR\_DAMAGE\_GRAPHICS\_TOTAL\_NUM  
ATTR\_DAMAGE\_GRAPHIC\_PERCENT  
ATTR\_DAMAGE\_GRAPHIC\_APPLY\_MODE  
ATTR\_TRAIN\_LOCATIONS\_ENTRY\_MOD  
ATTR\_TRAIN\_LOCATIONS\_TOTAL\_NUM  
ATTR\_ADD\_ARMOR\_TYPE  
ATTR\_ADD\_ATTACK\_TYPE  
ATTR\_CHARGE\_TARGET  
ATTR\_SIZE\_CLASS

## **Resource Constants** {#resource-constants}

Resource constants are used by [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and [effect percent](#effect_percent-effecttype-type-attributetype-%) to modify various things in the gamedata.  Those resources that are predefined are listed below.

* Other resources (see [Advanced Genie Editor](#advanced-genie-editor) or the guides listed below) must be manually defined (with [\#const](##const-constant-identifier)) before they can be used.

A full list of available resources can be found in **resources\\\_common\\xs\\Constants.xs** in your DE game directory, but most will need to be defined as an RMS constant before you can use them.  
There are also several attempts to document these resources:

* [User Generated Content Guide](https://ugc.aoe2.rocks/general/resources/resources/)  
* [AI scripting reference](https://airef.github.io/parameters/parameters-details.html#ResourceAmount)  
* [UserPatch Effects Guide](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=4,44466,0,365)

AMOUNT\_FOOD  
AMOUNT\_WOOD  
AMOUNT\_STONE  
AMOUNT\_GOLD  
AMOUNT\_POPULATION\_CAP  
AMOUNT\_POPULATION  
AMOUNT\_CONVERT\_PRIEST  
AMOUNT\_CONVERT\_BUILDING  
AMOUNT\_BONUS\_POPULATION\_CAP  
AMOUNT\_TOWN\_CENTER\_UNAVAILABLE  
AMOUNT\_STARTING\_FOOD  
AMOUNT\_STARTING\_WOOD  
AMOUNT\_STARTING\_STONE  
AMOUNT\_STARTING\_GOLD  
AMOUNT\_BUILDING\_TRICKLE\_FOOD  
AMOUNT\_BUILDING\_TRICKLE\_WOOD  
AMOUNT\_BUILDING\_TRICKLE\_STONE  
AMOUNT\_BUILDING\_TRICKLE\_GOLD  
AMOUNT\_REVEAL\_ENEMY  
AMOUNT\_REVEAL\_RELICS  
AMOUNT\_ELEVATION\_HIGHER\_BONUS  
AMOUNT\_ELEVATION\_LOWER\_BONUS  
AMOUNT\_MONUMENT\_TRICKLE\_FOOD  
AMOUNT\_MONUMENT\_TRICKLE\_WOOD  
AMOUNT\_MONUMENT\_TRICKLE\_STONE  
AMOUNT\_MONUMENT\_TRICKLE\_GOLD  
AMOUNT\_FOOD\_GENERATION  
AMOUNT\_WOOD\_GENERATION  
AMOUNT\_STONE\_GENERATION  
AMOUNT\_GOLD\_GENERATION  
AMOUNT\_WORKSHOP\_TRICKLE\_FOOD  
AMOUNT\_WORKSHOP\_TRICKLE\_WOOD  
AMOUNT\_WORKSHOP\_TRICKLE\_STONE  
AMOUNT\_WORKSHOP\_TRICKLE\_GOLD

## **Technology Constants** {#technology-constants}

Technology constants are used by [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and [effect percent](#effect_percent-effecttype-type-attributetype-%) to modify aspects related to technologies.  No technologies have predefined constants, so you must define them first (with [\#const](##const-constant-identifier)) before using them.

* Use [Advanced Genie Editor](#advanced-genie-editor) to view technologies and their IDs.  
* You can also check out this website: [https://halfon.aoe2.se/](https://halfon.aoe2.se/)

## **ModifyTech Constants**

ModifyTech constants are used by [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and [effect percent](#effect_percent-effecttype-type-attributetype-%) to modify aspects related to technologies.

ATTR\_SET\_TIME  
ATTR\_ADD\_TIME  
ATTR\_SET\_FOOD\_COST  
ATTR\_SET\_WOOD\_COST  
ATTR\_SET\_STONE\_COST  
ATTR\_SET\_GOLD\_COST  
ATTR\_SET\_LOCATION  
ATTR\_SET\_BUTTON  
ATTR\_SET\_ICON  
ATTR\_SET\_NAME  
ATTR\_SET\_DESCRIPTION  
ATTR\_SET\_STACKING   	 /\* allow techs to be researched 256 times\! \*/  
ATTR\_SET\_STACKING\_RESEARCH\_CAP  
ATTR\_SET\_HOTKEY  
ATTR\_SET\_STATE  
ATTR\_ADD\_FOOD\_COST  
ATTR\_ADD\_WOOD\_COST  
ATTR\_ADD\_STONE\_COST  
ATTR\_ADD\_GOLD\_COST

## **Class Constants** {#class-constants}

Class constants can be used with [guard\_state](#guard_state-objecttype-resourcetype-resourcedelta-flags), [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and [effect percent](#effect_percent-effecttype-type-attributetype-%) to target all variations of a unit type, for example all villagers.

There are additional classes which are not predefined.  A list can be found in **resources\\\_common\\xs\\Constants.xs** in your DE game directory, or by using  [Advanced Genie Editor](#advanced-genie-editor)  
Those must be manually defined (with [\#const](##const-constant-identifier)) before they can be used.

VILLAGER\_CLASS  
BUILDING\_CLASS  
OCEAN\_FISH\_CLASS  
SHORE\_FISH\_CLASS  
FARM\_CLASS  
TREE\_CLASS  
TOWER\_CLASS  
WALL\_CLASS  
GATE\_CLASS  
KING\_CLASS  
LIVESTOCK\_CLASS  
INFANTRY\_CLASS  
ARCHERY\_CLASS  
ARCHERY\_CANNON\_CLASS  
CAVALRY\_CLASS  
CAVALRY\_ARCHER\_CLASS  
CAVALRY\_CANNON\_CLASS  
MONASTERY\_CLASS  
SIEGE\_WEAPON\_CLASS  
SCORPION\_CLASS  
PACKED\_TREBUCHET\_CLASS  
UNPACKED\_TREBUCHET\_CLASS  
PETARD\_CLASS  
WARSHIP\_CLASS

## **Miscellaneous Constants** {#miscellaneous-constants}

### **Map Types** {#map-types}

Map type constants are used only for [ai\_info\_map\_type](#ai_info_map_type-maptype-isnomad-ismichi-showtype).  If your map is not very similar to a commonly played existing map, it is best to use CUSTOM, or to leave out [ai\_info\_map\_type](#ai_info_map_type-maptype-isnomad-ismichi-showtype) entirely.

* Map types are always true when checking for them with [if/elseif](#endif) so there is no point in doing so.  
* Note that KING\_OF\_THE\_HILL refers to a map type and is always true; for the game-mode [conditional](#heading-1), use KING\_OT\_HILL instead\!  
* Non-predefined map types can be seen in this [json file](https://github.com/SiegeEngineers/aoc-reference-data/blob/master/data/datasets/100.json#L246), although it is untested whether these work and can be recognized by an AI.

ARABIA  
ARCHIPELAGO  
ARENA  
BALTIC  
BLACK\_FOREST  
COASTAL  
CONTINENTAL  
CRATER\_LAKE  
FORTRESS  
GHOST\_LAKE  
GOLD\_RUSH  
HIGHLAND  
ISLANDS  
KING\_OF\_THE\_HILL  
MEDITERRANEAN  
MIGRATION  
MONGOLIA  
NOMAD  
OASIS  
RIVERS  
SALT\_MARSH  
SCANDANAVIA  
TEAM\_ISLANDS  
YUCATAN  
STEPPE  
BUDAPEST  
VALLEY  
ATLANTIC  
LAND\_OF\_LAKES  
LAND\_NOMAD  
CENOTES  
GOLDEN\_HILL  
MEGARANDOM  
MICHI  
AMBUSH  
CUSTOM  
NILE\_DELTA  
MOUNTAIN\_PASS  
SERENGETI  
SOCOTRA  
KILIMANJARO

### **Cliff Types** {#cliff-types}

Used by [cliff\_type](#cliff_type-clifftype).

CT\_GRANITE  
CT\_DESERT  
CT\_SNOW  
CT\_MARBLE  
CT\_LIMESTONE  
CT\_TERRACE

### **Season Types** {#season-types}

Used by [color\_correction](#color_correction-colorcorrectiontype).  
See [this spreadsheet](https://docs.google.com/spreadsheets/d/14DFMuC4CLF8FfBroSbwHU_2gzmdDnwM0SE0drT99Bkg)

CC\_DEFAULT  
CC\_AUTUMN  
CC\_WINTER  
CC\_JUNGLE  
CC\_DESERT  
CC\_NIGHT  
CC\_EVENING  
CC\_SPRING  
CC\_SAVANNAH  
CC\_ARCTIC  
CC\_RAINFOREST  
CC\_SWAMP  
CC\_STEPPES  
CC\_MISTY  
CC\_SUMMER  
CC\_MURKY  
CC\_BRUMOUS  
CC\_TWILIGHT  
CC\_DARKNESS

### **Water Definitions** {#water-definitions}

Used by [water\_definition](#water_definition-watertype).  
See [this spreadsheet](https://docs.google.com/spreadsheets/u/0/d/1GRcBBGhBVeGGfSh7BoG810dzSWVB0xGOBx2Jlc4Y8aY/edit)

WD\_DEFAULT  
WD\_AFTERNOON  
WD\_ARCTIC  
WD\_CALM  
WD\_CHOPPY  
WD\_DARK\_NIGHT  
WD\_DIMMED  
WD\_EVENING  
WD\_HURRICANE  
WD\_MOONLIT\_NIGHT  
WD\_MORNING  
WD\_MURKY  
WD\_NIGHT  
WD\_NOON  
WD\_OCEAN  
WD\_RED\_TIDE  
WD\_STORMY  
WD\_SUNRISE  
WD\_SUNSET  
WD\_SWAMP  
WD\_TROPICAL

### **Assign Types** {#assign-types}

Used by [assign\_to](#assign_to-assigntarget-number-mode-flags).

AT\_PLAYER  
AT\_COLOR  
AT\_TEAM

### **Player Data Constants**

DATA\_CIV\_NAME\_ID

### **Civilizations** {#civilizations}

Used for [set\_gaia\_civilization](#set_gaia_civilization-civnumber).  The first number is the ID; the number in brackets is the architecture style.  Image is a screenshot from [Advanced Genie Editor](#advanced-genie-editor).  Pre-defined civilization constants shown below the screenshot.  
![][image5]

CIVILIZATION\_GAIA  
CIVILIZATION\_BRITONS  
CIVILIZATION\_FRANKS  
CIVILIZATION\_GOTHS  
CIVILIZATION\_TEUTONS  
CIVILIZATION\_JAPANESE  
CIVILIZATION\_CHINESE  
CIVILIZATION\_BYZANTINES  
CIVILIZATION\_PERSIANS  
CIVILIZATION\_SARACENS  
CIVILIZATION\_TURKS  
CIVILIZATION\_VIKINGS  
CIVILIZATION\_MONGOLS  
CIVILIZATION\_CELTS  
CIVILIZATION\_SPANISH  
CIVILIZATION\_AZTECS  
CIVILIZATION\_MAYA  
CIVILIZATION\_HUNS  
CIVILIZATION\_KOREANS  
CIVILIZATION\_ITALIANS  
CIVILIZATION\_HINDUSTANIS  
CIVILIZATION\_INCA  
CIVILIZATION\_MAGYARS  
CIVILIZATION\_SLAVS  
CIVILIZATION\_PORTUGUESE  
CIVILIZATION\_ETHIOPIANS  
CIVILIZATION\_MALIANS  
CIVILIZATION\_BERBERS  
CIVILIZATION\_BURMESE  
CIVILIZATION\_KHMER  
CIVILIZATION\_MALAY  
CIVILIZATION\_VIETNAMESE  
CIVILIZATION\_BULGARIANS  
CIVILIZATION\_TATARS  
CIVILIZATION\_CUMANS  
CIVILIZATION\_LITHUANIANS  
CIVILIZATION\_BURGUNDIANS  
CIVILIZATION\_SICILIANS  
CIVILIZATION\_POLES  
CIVILIZATION\_BOHEMIANS  
CIVILIZATION\_DRAVIDIANS  
CIVILIZATION\_BENGALIS  
CIVILIZATION\_GURJARAS  
CIVILIZATION\_ROMANS  
CIVILIZATION\_ARMENIANS  
CIVILIZATION\_GEORGIANS  
CIVILIZATION\_ACHAEMENIDS  
CIVILIZATION\_ATHENIANS  
CIVILIZATION\_SPARTANS  
CIVILIZATION\_SHU  
CIVILIZATION\_WU  
CIVILIZATION\_WEI  
CIVILIZATION\_JURCHENS  
CIVILIZATION\_KHITANS

### **Language String IDs** {#language-string-ids}

Can be used with [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and ATTR\_NAME\_ID to rename objects.  Only the following are pre-defined be default:

STRING\_DINGO  
STRING\_ALLIGATOR  
STRING\_EMU  
STRING\_LEOPARD  
STRING\_CHEETAH  
STRING\_WARTHOG  
STRING\_BUSHPIG  
STRING\_URIAL  
STRING\_DOG

# 

# **Scripting and Testing** {#scripting-and-testing}

## **Standard Units and Resources** {#standard-units-and-resources}

In DE, you will find the object generation contained within the **GeneratingObjects.inc** file, with map scripts activating specific parts of it.  However, it is much easier to look at **land\_resources.inc** which is where the AoC objects generation was stored.  That isn't as balanced, but is much more readable.

* For an example of object generation, I have parsed down and simplified GeneratingObjects.inc into a readable format, see: [Simplified Standard Objects Generation](#simplified-standard-objects-generation)


The standard starting units that you should give each player are:

* 1 town center at [max\_distance\_to\_players](#max_distance_to_players-distance) 0  
* Villagers (without specifying how many) at about 6 tiles away (this will automatically adjust for the civilization in AoC/UP/HD, while in DE any extra villagers will be spawned by the town center)  
* 1 scout (will automatically be an eagle scout or camel scout when necessary)  
* Any [game-mode specific](#game-mode-support) objects 

The standard (DE) starting resources **per player** are:

* 1 group of 6 forage bushes at least 10 tiles away  
* 1 group of 7 gold mines at least 10 tiles away  
* 1 group of 4 gold mines at least 18 tiles away  
* 1 group of 4 gold mines at least 21 tiles away  
* 1 group of 5 stone mines at least 12 tiles away  
* 1 group of 4 stone mines at least 16 tiles away  
* 1 group of 4 sheep at around 7 tiles (if cows/water buffalo, use 1 group of 3 instead)  
  * In tournament  maps, 1 or all of these often start under control of the player.  
* 2 groups of 2 sheep at a shared variable min distance (14-24) away (if cows/water buffalo, use 1 group of 3, or 2+1 instead)  
* 2 individual boar at least 16 tiles away  
* 1 group of either 3 or 4 deer at a variable min distance (14-24) away  
* 1 individual predator at least 34 tiles away  
* 2 individual trees at 4-5 tiles away  
* 3 individual trees at 6-8 tiles away

Notes:

* "at least" means that [find\_closest](#find_closest) is being used in combination with a minimum distance.  
* It is not necessary to conform to the standard starting resources, but they provide a good starting point.  
  * Indeed, various official maps use different distributions depending on the available space and the nature of the map.  
* Sheep/deer/boar can also be their variants (ie. goat/ostrich/elephant for example)  
* If distances are randomized, it is best to randomize them in bands, so that no player gets a super far distance compared to other players.

The standard (DE) resources **by map size** (scattered resources) are:

* 5/5/5/7/8/∞/∞ relics on tiny/small/medium/large/huge/gigantic/ludicrous maps  
* Groups of 4 berries on large/huge/gigantic/ludicrous, at least 40 tiles from players (with a very large [temp\_min\_distance\_group\_placement](#temp_min_distance_group_placement-distance) to ensure low density)  
* 2/2/3/3/4/5/26 groups of 3/3/3/3/4/4/4 gold each, on tiny/small/medium/large/huge/gigantic/ludicrous maps, at least 40 tiles from players  
* 2/2/3/3/4/∞/∞ groups of 2/2/3/4/4/4/4 stone each, on tiny/small/medium/large/huge/gigantic/ludicrous maps, at least 40 tiles from players  
* 2 groups of 1 predator, with [set\_scaling\_to\_map\_size](#set_scaling_to_map_size) at least 40 tiles from players  
* ∞ shore fish, with [temp\_min\_distance\_group\_placement](#temp_min_distance_group_placement-distance) 6  
* 6 fish with [set\_scaling\_to\_map\_size](#set_scaling_to_map_size) and [min\_distance\_group\_placement](#min_distance_group_placement-distance) 4  
* ∞ fish of a different type, with [min\_distance\_group\_placement](#min_distance_group_placement-distance) 8  
* 30 individual trees, with [set\_scaling\_to\_map\_size](#set_scaling_to_map_size)  
* 4 birds with [set\_scaling\_to\_map\_size](#set_scaling_to_map_size)

Notes:

* ∞ means an excess of what will actually fit.  
* For scattered resources you can either specify a fixed number for each size, use [set\_scaling\_to\_map\_size](#set_scaling_to_map_size) and/or place an excess while specifying a high [temp\_min\_distance\_group\_placement](#temp_min_distance_group_placement-distance) to restrict the actual count.  All of these approaches can yield similar results.  
  * For smaller maps and more important resources (ie. relics, gold and stone) the first approach is generally used because it gives the most control.  
* On island-style maps, extra resources are instead placed per-player to ensure the same amount on each island.  
  * For example, on 1v1 tiny islands the relics are 2 for each player and 1 on a central island.  
* It is not necessary to conform to the standard starting resources, but they provide a good starting point.  
  * Indeed, various official maps use different distributions depending on the available space and the nature of the map.  
* The exact values are subject to change in future DE updates.

## **Simplified Standard Objects Generation** {#simplified-standard-objects-generation}

The **GeneratingObjects.inc** file is used by many of the DE maps to generate objects.  Each map passes various inputs that activate parts of that file.

* For example, \#define GNR\_STARTGOLD744CL activates the sections necessary to give the classic 7+4+4 starting gold.

The file is difficult to comprehend and can be especially confusing for newer scripters.  I have therefore parsed out all of the parts that are activated by 2021 Arabia and Coastal, and then merged and simplified those to give the scripts you will find below.  It provides a pretty good overview of how DE handles object generation.  The second one also shows how Empire Wars is implemented.  It is subject to change if the object generation in DE is updated.

* [Simple DE Objects Generation (No Empire Wars)](https://www.dropbox.com/s/r2y3wbp4rrx784c/GeneratingObjectsSimple.inc?dl=1) (very simple)  
* [Clean DE Objects Generation with Empire Wars](https://www.dropbox.com/s/gozfzrb7n902rpq/GeneratingObjectsCleanWithEW.inc?dl=1) (more complicated)  
* There is a project on GitHub to make a GeneratingObjects Parser; see [here](https://github.com/gfruleux/AoE2DERMSExtract), [here](https://github.com/gfruleux/AoE2DERMSParser/releases) and [here](https://github.com/gfruleux/aoe2de_rms_genobj_parser)

## **Game Mode Support** {#game-mode-support}

The only game-mode that you absolutely must support is regicide, otherwise players will instantly lose because they lack a king.  Nomad will be more streamlined if you follow the advice here.  Death Match and Infinite Resources will be less cluttered if you take the time to remove unnecessary stuff.  Empire Wars is implemented on a per-map basis, so will play out like random map unless you manually code for the units and buildings.

### **Regicide** {#regicide}

In regicide mode, lacking a King will trigger instant defeat.  Also the starting resources are 500 wood/food, 0 gold, and 150 stone.  Spies is replaced by treason.  
It is also possible to use the secondary game mode tick box for regicide instead of the main regicide game mode.  In this case, starting resources are inherited from the chosen game mode and both spies and treason will be available.

* **Required:** give each player a king.  
* Usually a castle and 7 additional villagers are given as well (with the castle providing the housing space for the extra villagers).  
* Optional: some maps give players a tower instead of a castle, while nomad maps might not give any buildings.  
* Optional: some maps may adjust the starting resources to be standard instead.

### **King of the Hill** {#king-of-the-hill}

A monument automatically spawns in the center.  In DE, controlling the monument grants a resource trickle.  This trickle can be modified by using [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) on the relevant [constants](#resource-constants).

### **Nomad**

Nomad is not actually a game mode.  Nomad is any map where the player starts without a town center and must first build one with their villagers.  If you make a nomad map, you should consider these things:

* Make sure to specify 1 for the **isNomad** flag for [ai\_info\_map\_type](#ai_info_map_type-maptype-isnomad-ismichi-showtype)  
  * Example: ai\_info\_map\_type CUSTOM 1 0 0  
  * This may help AIs and will prevent a visibility bug with allied male villagers (fixed in DE)  
* Specify [nomad\_resources](#nomad_resources) to add the cost of a town center (275 Wood, 100 Stone) to every player's starting resources.  
  * If you do not do this, players will first need to build a lumber camp and gather the necessary wood to afford a town center.  
* Do not include a scout or predators, as these would be able to kill villagers very early.  
* Consider adding [force\_nomad\_treaty](#force_nomad_treaty) if you want to prevent villager fighting until everyone has built their town center. 

### **Death Match**

Players start with 20000 wood/food, 10000 gold, 5000 stone.  Typically played in post-imperial.

* Remove berries, sheep, deer, boar, wolves, straggler trees and shore fish, since players will not have time to gather from these resources, and they just get in the way.

### **Sudden Death**

Players cannot construct new town centers (exception: the first one for nomad starts) and are defeated if they lose their town center.

* Optional: Put some flags or something around the town center to remind people how important it is.

### **Infinite Resources** (DE only)

This is a resource setting rather than a game mode.  Players will have infinite resources.

* Remove all resources except where required for the visual appeal of the map.  
* Do not remove relics, because some civilizations use them for their bonus (ie. Lithuanians).

### **Empire Wars** (DE only) {#empire-wars-(de-only)}

Empire Wars is a new game mode in DE.  On Empire Wars, villagers will start harvesting the nearest resource. Huns begin with no houses and extra resources to compensate.  These are the only hardcoded changes.

The goal of Empire Wars is to provide a working feudal age base with an economic population of 28, but you must do so manually.  Check out [Simplified Standard Objects Generation](#simplified-standard-objects-generation) in the Appendix for a consolidated Empire Wars implementation.  
The standard Empire Wars start includes the following:

* 1 town center  
* 1 scout slightly further away than usual  
* A total of 28 villagers distributed across various resources  
  * On water-heavy maps, some of the villagers may instead be fishing ships  
* 2 farms around the town center with 1 villager on each  
* 1 mill next to the primary berries  
* 4 villagers next to the primary berries  
* 1 mining camp next to the primary gold  
* 4 villagers next to the primary gold  
* 3 lumber camps on the closest forests  
* 4/4/4 villagers by the lumber camps  
* 1 sheep/cow under the TC  
* 6 villagers idle under the TC  
* 1 blacksmith  
* 6 houses, forming a pseudo-wall  
* 1 barracks  
* 4 sheep or 3 cows close to the players  
* No further sheep/cows and no boar  
* No straggler trees around the town center  
* Reduced straggler trees on the map in general

### **Battle Royale** (DE only) {#battle-royale-(de-only)}

Battle Royale is a new game mode in DE, with several hardcoded changes.  The map gradually constricts, destroying any objects and replacing terrains with a corruption terrain.  Gaia buildings can repeatedly switch control to any player within their line of sight, if the current owner is not within line of sight (includes gaia).  Players always start with zero stone, regardless of the resource level set in the lobby.  Town centers contain a button to pack them into a cart for relocating.  
The official Battle Royale maps are custom designed for this game mode.  They use the new trade workshop (ID 1647\) to generate resources for players who control them.  A resource trickle (ID 1654\) is also given to players, along with a few hero units to start with.  The maps are covered in "camps" \- collections of gaia buildings that can be captured.  Powerful camps (especially castles) are guarded by numerous unconvertible (see [set\_gaia\_unconvertible](#set_gaia_unconvertible)) gaia units.  

* Consider disabling the following units and buildings or including the file BR\_conditions.inc which contains these changes:  
  \<PLAYER\_SETUP\>

\#const SPIES 408  
\#const FLEMISH\_REVOLUTION 755  
\#const FIRST\_CRUSADE 756  
\#const DONJON\_ENABLER 775  
\#const TRADE\_COG\_ENABLER 180  
\#const FISH\_TRAP\_ENABLER 357

effect\_amount DISABLE\_TECH SPIES ATTR\_DISABLE 408  
effect\_amount DISABLE\_TECH FLEMISH\_REVOLUTION ATTR\_DISABLE 755  
effect\_amount DISABLE\_TECH FIRST\_CRUSADE ATTR\_DISABLE 756  
effect\_amount DISABLE\_TECH DONJON\_ENABLER ATTR\_DISABLE 775  
effect\_amount DISABLE\_TECH TRADE\_COG\_ENABLER ATTR\_DISABLE 180  
effect\_amount DISABLE\_TECH FISH\_TRAP\_ENABLER ATTR\_DISABLE 357  
effect\_amount ENABLE\_OBJECT FISHING\_SHIP ATTR\_DISABLE 0  
effect\_amount MOD\_RESOURCE AMOUNT\_FOOD\_GENERATION ATTR\_ADD 15  
effect\_amount MOD\_RESOURCE AMOUNT\_WOOD\_GENERATION ATTR\_ADD 15  
effect\_amount MOD\_RESOURCE AMOUNT\_GOLD\_GENERATION ATTR\_ADD 15

### **Antiquity Mode** (DE only)

A lobby setting that can be toggled to allow trade to generate wood.  On the official maps it is also used to generate oysters as a water-based gold source.  You can check for the ANTIQUITY\_MODE conditional and generate oysters if it is active.

## **AI Support**

AIs will be able to play better on maps that are more standard, and which offer plenty of space, and good access to resources.  Very few AIs can effectively migrate bases to new islands or manage fleets across multiple isolated bodies of water.

This guide by AI scripter marathon16 covers more things to consider: [How to make your RMS script more AI-friendly](https://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42306,,30)

* Note that some portions of the AI scripting community are (still) on UP/WK, not on DE.

## **Testing** {#testing}

### **Scenario Editor**

You can generate maps in the scenario editor (UP/HD/DE).  Custom maps are shown in the map list.  You do not need to restart the game; just save changes to your script and hit "generate map" to observe the changes.  You can specify a specific seed to debug said seed or to observe the exact effect of changing some part of your script.  The usual process of random map scripting involves having both the map script and the scenario editor open, and repeatedly generating your script as you work on it.

* By default, players will be unteamed in the scenario editor, but if you set up teams in the diplomacy tab, you can test team maps (UP/DE only)  
* You can test the object generation for other game modes such as [Empire Wars](https://www.ageofempires.com/games/aoeiide/empire-wars/) by selecting secondary game modes from the victory tab.

Testing in the scenario editor has some limitations and bugs:

* [set\_gaia\_civilization](#set_gaia_civilization-civnumber) [resource\_delta](#resource_delta-amount) [set\_gaia\_unconvertible](#set_gaia_unconvertible) all **do not work** when testing from the editor.  This also applies to many things you might change with [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and [effect\_percent](#effect_percent-effecttype-type-attributetype-%).  
* Bug: Walls may sometimes have gaps in them or fail to generate entirely.  This is a legacy issue exclusive to the scenario editor, so don't be worried if you see gaps.

### **Single Player**

Alternatively, you can test in single-player.  This may be necessary for testing specific game modes and/or lobby settings.  It may be beneficial to set visibility to "All Visible" or to use the **marco** and **polo** cheats.

* When in game, you can bring up the menu and hit "restart" \- this will regenerate the map from the same seed, but will use any changes to your script that you have saved.  If you want to test a different seed, you need to start a new match.

### **Debugging Tips**

* You do not need to reboot AoE2 to see changes in your map script.  Simply save changes in the file and generate the map again.  
* Both the scenario editor and single player offer the opportunity to repeatedly generate using the same map seed and then make changes until a particular buggy generation no longer occurs.   
* An incomplete [comment](#comments) (one that opens but doesn't close) can quickly be used to disable large parts of your script.  
* [Random code](#random-code) may influence other bits of random code in unrelated areas when using the same seed; ie. commenting out a random block at the end of your script may change which random branch is chosen at a different (earlier) point in your script.  
* Generating a large excess with [number\_of\_objects](#number_of_objects-amount) can be used to visualize all possible spawn locations for that object.  
* Using [height\_limits](#height_limits-min-max) with terrain of a different [minimap color](#minimap-colors) can help visualize on the minimap where [elevation](#\<elevation_generation\>) is being generated.   
* [default\_terrain\_replacement](#default_terrain_replacement-terraintype) can be used to visualize which paths [connections](#\<connection_generation\>) are taking.  
* You can view the map in [CaptureAge](#captureage) while testing from the scenario editor or single player.  
* Adding EDITOR to the launch options will launch the game directly into the scenario editor (DE only)  
* Adding KEEP\_MODS\_AFTER\_CRASH to the launch options can be helpful if your game crashes occasionally while testing your map.

## **Loading Times**

The actual parser is not particularly fast and it will still go through everything in the file, including comments and logical branches that are not chosen.  Maps that are over 1 MB in file size will take several seconds to parse, during which the game will appear to stop responding.

* This is not a concern for most maps.  Only extremely large maps such as MegaRandom (380 KB) or [Dire Straits](https://docs.google.com/document/d/1E_Si9iXmzUqFuptkW-8F6XdmoxDXNUG36XIhnh86krU/edit) (1700 KB) cause any noticeable delay.   
* If your map is considerably smaller, but still very slow to load, it may be due to having many cases of [actor\_area\_to\_place\_in](#actor_area_to_place_in-identifier) or computationally difficult [connection generation](#\<connection_generation\>).  Also keep in mind that the first time any textures and sprites are loaded into memory takes (significantly) longer than subsequent generations (noticeable only on DE, where the textures and sprites are larger).  
* Lobby transfer time is perhaps the most significant consideration.  Files over 1 MB in file size may take over a min to transfer to other players in the lobby (tested in DE).

## **Publishing a Map** {#publishing-a-map}

If you are just making a map for friends, you just could send them the file and have them manually place it in their game directory.  For any other cases, it makes sense to upload your map as a mod.

### **Definitive Edition**

DE does not use the Steam Workshop.  You will need a Microsoft account.  If you don't have an account, create one on [https://account.microsoft.com/](https://account.microsoft.com/)  
You can browse mods at [https://www.ageofempires.com/mods/](https://www.ageofempires.com/mods/)   
However, subscribing in your browser downloads nothing.  To actually get a mod, you must subscribe to it in-game using the mod manager.  
You can also use [https://mods.aoe2.se/](https://mods.aoe2.se/) to browse and download mods without using the official site.

**(NOT RECOMMENDED) To publish your own map as a mod using the in-game mod manager:**

* Navigate to C:\\Users\\\<username\>\\Games\\Age of Empires 2 DE\\\<numericID\>\\mods\\local  
* There create a folder with the name of the your mod  
* Then create sub-folders to mirror the main game directory  
* The final result should look like this:

C:\\Users\\Zetnus\\Games\\Age of Empires 2 DE\\76561198019184368\\mods\\local\\Zetnus HyperRandom\\resources\\\_common\\random-map-scripts

* Put your map(s) in that random-map-scripts folder  
* Sign in to your Microsoft account by clicking on your name in the main menu  
* In game, navigate to the "My mods" tab, within "Mods"  
* Click on "Publish Mod"  
* Choose a title and make sure the correct folder is selected  
* Choose an image (it must be a png or jpg)  
* Add a description.  If the text turns red, that means DE's incompetent chat filter doesn't like something you wrote.  You can either try and fix it, or just leave the description blank for now.  
* You cannot edit changelongs later, so double check your spelling there\!  
* Hit "Publish Now"  
* Once it is uploaded, a web browser window will open showing your mod.  
* Edit the description using on the website and re-add all the profane obscenities that the chat filter didn't like, and/or to add more images.

**To update your mod:**

* Place the new files in the relevant folder (in mods\\local)  
* Navigate to "My Mods" in-game  
* Click on "Update Mod"  
* Follow the steps as above.  
* Updates should be pushed out to players automatically (when they restart the game?)

**(RECOMMENDED) To publish your own map as a mod using the website:**

* Follow the same steps as above, but do not start the game.  
* Right click in windows explorer and choose **new \> Compressed (zipped) Folder**.  
* Rename the resulting empty .zip file with the name of your mod.  
* Copy the contents of your mod folder into the renamed zip file.  
* Check the contents of your zip; if you see a folder with the same name as your zip, **this will NOT work**.  Move the contents of that part up one level.

**Wrong ✘: Zetnus HyperRandom.zip\\Zetnus HyperRandom\\resources\\\_common\\random-map-scripts**  
**Correct ✔: Zetnus HyperRandom.zip\\resources\\\_common\\random-map-scripts**

* Upload your mod to [https://www.ageofempires.com/mods/create/](https://www.ageofempires.com/mods/create/)  
* To update your mod using the website, follow exactly the same steps except that you will need to go to [https://www.ageofempires.com/mods/mine/](https://www.ageofempires.com/mods/mine/) and choose the relevant mod and click on "edit"

**To check if your mod works:**

* Subscribe to the mod using the mod browser in game.  
* Go to the Installed Mods tab and disable the local version of your mod.  
* In the Installed Mods tab, if the subscribed version of your mod has a red exclamation mark, it will not work.  Check if you messed up your folder names.  
* If your mod has custom map icons, you will need to restart the game (after enabling the mod) before the icons are visible in the lobby.

### **HD Edition (2013)**

The HD Edition uses the Steam Workshop.  The process is fundamentally similar to using the in-game mod manager in DE.  Follow this guide:  
[How to Publish/Update Workshop Items](https://steamcommunity.com/workshop/discussions/18446744073709551615/864979883911637197/?appid=221380)

### **Voobly**

[Step-by-step guide for uploading a mod](https://www.voobly.com/pages/view/uploadmod)  
[Game Mod Guide](https://www.voobly.com/pages/view/gamemods)

### **AoE2map**

[https://aoe2map.net/](https://aoe2map.net/)  
This is an external site that has been used by the RMS community to upload map scripts, in the pre-DE era.  Just make an account, everything is very self-explanatory.

### **Age of Kings Heaven**

[Age of Kings Heaven \- The Blacksmith :: Random Maps](http://aok.heavengames.com/blacksmith/lister.php?category=random)  
This is a very old site, where you can find a trove of older map scripts.  You'll need to register an account before you can upload to the blacksmith.  Note that the file size limit for screenshots is very low (by modern standards).  Also note that the blacksmith is curated \- this means that any uploads will need to be approved by staff before they are visible.  This may take up to 1-2 weeks if people are busy.  So be patient.

### **Full Map Screenshots![][image6]**

In the CD version of the game (including UP and WK), you can take a screenshot of the entire map, using CTRL+F12  
This was broken with the new rendering engine in HD, and has not been reimplemented for DE.  However, DE officially supports [CaptureAge](#captureage), which is your best option to take full map screenshots in DE.

Alternatively, there are several implementations that attempt to mimic the behavior, but they rely on using an external program to take a bunch of screenshots and then stitch them together.  See external guide: [AoE2 DE Full-Map Screenshot Guide](https://docs.google.com/document/d/e/2PACX-1vQWGL0UYvF5cn7L6bR72J57oj8n6TqY5hVThD9WfECUnLsNZSvhBLUB1LDoJ4pXXOIVsTs5kDVnTrmW/pub) and this site: [AoE Full Map Capture by coltenney](https://coltenney.itch.io/aoe-full-map-capture)

If your map is backwards-compatible, you can take screenshots in UP or WK.  But if you have used a lot of new terrains/objects/features, it may not be worth the effort to make it backwards-compatible.  
You can always just screenshot the minimap too.

### **CaptureAge![][image7]** {#captureage}

[CaptureAge · Home](https://captureage.com/)  
CaptureAge is a casting program for Age of Empires.  It was originally developed for use on Voobly.  The basic DE version is available to the public for free.  CaptureAge allows for zooming out all the way, and you can then use a snipping tool to take a screenshot of the whole map.

* Capture Age can be launched when using "test" from the scenario editor, or when playing a game with cheats enabled. Alternatively, Capture Age can be used to view recorded games.  
* The shortcut ALT+o can be used to hide the user interface and move the minimap to the corner or to hide it entirely.

### **Map Icons** {#map-icons}

**![][image8]**  
Map icons are the images that appear on the map selection screen in DE.

* Take a look at **resources\\\_common\\wpfg\\resources\\mapicons** or **widgetui\\textures\\menu\\mapicons** for reference.  
* The game will rescale your image into an appropriately-sized square.  The corners should be transparent.  
* The simple way is to provide a .png file of the same name as your map script, in the same folder as your map script.  No .json file needed.  
* Map icons require **restarting the game** to appear after enabling a map mod.


It is also possible to make a .json file of the same name as one of your maps, and then reference the image(s), which can be in a different folder, or be a different file format.

* Example .json file:

  {

  	"custommaps" : \[{

          	"name" : "Green Arabia",

          	"iconRef" : "IconGreenArabia"

  	}\],

  	"UserMaterials": \[{

      		"Material": "IconGreenArabia",

      		"FileName": "Green Arabia.dds"

  	}\]

  }

[Map Icons Made Easy (video)](https://www.youtube.com/watch?v=ADL2EMBdhzk) 20 min video covering everything you might want to know about making map icons

## **Updating an Old Map for DE** {#updating-an-old-map-for-de}

Theoretically, an old map script should run on DE without having to change anything, however there are a few things to look out for.

### **Elevation Scaling**

There was a legacy bug where [set\_scale\_by\_size](#set_scale_by_size) and [set\_scale\_by\_groups](#set_scale_by_groups) for elevation had their behavior inverted.  This bug has been fixed in DE.  Additionally, it was not previously known that [set\_scale\_by\_size](#set_scale_by_size) and [set\_scale\_by\_groups](#set_scale_by_groups) are mutually exclusive, since the standard maps usually use both attributes.  As a result, elevation scaling will behave differently in DE than it would have pre-DE.  A map can be made compatible with both DE and pre-DE by using a simple conditional, or if you only need your map to run on DE, all you need to do is swap the attributes.

**Example:** adjust elevation scaling according to game version.  
if DE\_AVAILABLE	set\_scale\_by\_size  
else	set\_scale\_by\_groups	/\* this is bugged and and actually scales by size in pre-DE \*/  
endif

### **Base Terrain Default**

[~~base\_terrain (terrain)~~](#base_terrain-terraintype-2) ~~was changed in DE such that it no longer uses grass as the default if no base terrain is specified.  Some legacy maps will be missing forests and need to be updated by adding the following to any affected create\_terrain commands:~~  
~~base\_terrain GRASS~~  
Fixed as of Feb 2026

### **Additive Connections**

In DE connections act on the terrain that existed before connection generation, and connections cannot replace each other by default.  To use the legacy (pre-DE) behavior where connections can replace each other, activate [accumulate\_connections](#accumulate_connections)  
This only matters if you have multiple connections being generated sequentially (which is uncommon).

### **UserPatch Effects**

Most UserPatch effects are supported in DE, as of January 2021\.  However, [terrain\_state](#terrain_state-mode-parameter1-parameter2-flags) and [weather\_type](#weather_type-precipitationstyle-livecolor-fogcolor-waterdirection) are not implemented in DE.  Weather is cosmetic only and can be modified in DE using [color\_correction](#color_correction-colorcorrectiontype), while terrain restrictions can be modified with [effect\_amount](#effect_amount-effecttype-type-attributetype-amount).  Neither feature was commonly used in UP map scripts.  
A few UP effects may function differently in DE, so double check to make sure everything works as expected.  Specifically look at any units with modified attack or armor values.  
Also some effects have been depreciated or replaced such as ENABLE\_TECH.

### **WololoKingdoms Terrains**

If your map was made for WK and defines terrains using [\#const](##const-constant-identifier), you will need to redo these definitions, since WK moved various terrain IDs when compared to AoC/HD/DE. See [Special Note for WololoKingdoms](#special-note-for-wololokingdoms-hd)

### **Minor Stuff** 

* [min\_distance\_to\_players](#min_distance_to_players-distance) no longer applies to ALL lands anymore.  
* Certain unused objects in the gamedata lack graphics in DE (such as the beta berserk)    
* All object IDs in the 900s have been duplicated into the 1300s because the 900s are also used for object class IDs.  Use the new IDs for the relevant objects (most notably the elephant).   
  * Only matters if you are manually defining using [\#const](##const-constant-identifier)  
* [base\_elevation](#base_elevation-height) cannot be used for water lands (unlike in UP, where it can)  
* Beach terrains are no longer restricted terrains for placing boars, but still for deer.  Terrain restrictions can be modified with [effect\_amount](#effect_amount-effecttype-type-attributetype-amount)  
* [comments](#comments) in dead logical branches are now properly ignored, so if your map was relying on a buggy comment, you will need to fix that.  
* The Javelina now has only 300 food, so you could add 40 food to it with [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) or [resource\_delta](#resource_delta-amount) if you want the old amount of 340

### **New Things to Consider Adding**

* [enable\_balanced\_elevation](#enable_balanced_elevation) in every [create\_elevation](#create_elevation-maxheight-{-attributes-}) command  
* [set\_circular\_placement](#set_circular_placement) for all player objects unless using a walled (square) start  
* [avoid\_forest\_zone](#avoid_forest_zone-distance) and [avoid\_cliff\_zone](#avoid_cliff_zone-distance) to prevent stuck resources  
* [terrain\_mask](#terrain_mask-layer) when doing cosmetic terrain mixing (because it looks nice)  
* [color\_correction](#color_correction-colorcorrectiontype) (instead of [weather\_type](#weather_type-precipitationstyle-livecolor-fogcolor-waterdirection) from UP)  
* [force\_nomad\_treaty](#force_nomad_treaty) on nomad maps  
* [behavior\_version](#behavior_version-versionnumber) to use the new land generation behavior (make sure to adjust the land sizes accordingly)  
* Adding a custom distance to [set\_avoid\_player\_start\_areas](#set_avoid_player_start_areas-distance) if you want forests to stay further from players  
* [Empire Wars](#empire-wars-\(de-only\)) support  
* [override\_map\_size](#override_map_size-sidelength) on water maps to make them slightly larger  
* support for the additional [map sizes](#map-sizes)  
* [require\_path](#require_path-deviation) to prevent trapped player resources

# 

# **Links and Resources** {#links-and-resources}

## **Videos** {#videos}

TheMadCADer has a bunch of videos that are well worth watching; here is a link to the [playlist](https://www.youtube.com/watch?v=Fk9Sc6YqHFw&list=PLYYZYNnmocy0XrBC1m1xj1__xRoOri8G5)

## **Official Documentation**

* [DE RMS Feature Documentation](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/rms-features) by Forgotten Empires; has screenshots and examples, but has not been updated since the DE launch.  
* [.xs scripting in Age of Empires II: Definitive Edition](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/xs-scripting-in-age-of-empires-ii-definitive-edition) by Forgotten Empires, but probably does not include more recent additions.  
* [UserPatch Scripting Reference](http://userpatch.aiscripters.net/reference.html#) and [RMS \#Const Updates](http://userpatch.aiscripters.net/) \- both very useful for anything added by UP.  
* [AgeII HD Script Reference](https://steamcommunity.com/workshop/discussions/-1/2217311444333302935/?appid=221380) official, but has some typos (and is ultimately just a copy of the UP reference)  
* [Random Map Scripting Guide (RMSG)](http://aok.heavengames.com/blacksmith/showfile.php?fileid=11773) by Ensemble Studios (the same one you can find in your game directory).  (very outdated)

## **General Guides** {#general-guides}

* [AoE2DE UGC Guide](https://ugc.aoe2.rocks/) has guides on xs scripting, scenario triggers, and game data attributes  
* [AOE2 Random Map Scripting Part 1 – The Basics](https://twharris.dev/2021/04/11/aoe2-random-map-scripting-part-1-the-basics/) by Thomas Harris  
* [AOE2 Random Map Scripting Part 2 – Arabia](https://twharris.dev/2021/05/02/aoe2-random-map-scripting-part-2-arabia/) by Thomas Harris  
* [UP 1.5 Effects & How to use them in Maps](http://aok.heavengames.com/cgi-bin/aokcgi/display.cgi?action=ct&f=4,44466,,30) helps to understand the capabilities of UP  
* [XS Scripting For Beginners](https://divy1211.github.io/AoE2DE_UGC_Guide/general/xs/beginner/) everything you need to know about XS scripting  
* [Random Map Syntax](https://hungarian-notation.github.io/rms-toolkit/rms.xml#objects-create_object) very concise, but not fully up-to-date  
* [A Guide for Creating Maps](https://docs.google.com/document/d/1zzF-qYDnsW5s0vDsZ1bGpI55C5JefYldXQEfQaKFxU4/edit) by HenkDeSuperNerd; unfinished, but goes into good detail  
* [Random Map Scripting Links and FAQ](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=st&fn=28&tn=42485&st=recent&f=28,42485,0,365) forum thread that is also a precursor to this guide  
*  [Alchemy-AOE-Published-Specifications](https://github.com/Alchemy-AOE-Community/CHEM-Published-Specifications/tree/download-to-click-links/STANDARD) an attempt to codify the specifications for what constitutes a competitive map.

## **Specific Guides**

* [MadLands Utility](https://www.aoezone.net/threads/madlands-utility-for-rms.166398/) generate a bunch of fixed land positions using Excel, and also manage map packs more easily  
* [Error-Handling with actor areas](https://docs.google.com/document/d/1rShRudnsaqU8vgNuyhjSnFvLQq_K0eAF9Ftdl2KnY-o/edit) debugging map generations using actor areas  
* [Dire Straits & creating random RM maps](https://docs.google.com/document/d/1E_Si9iXmzUqFuptkW-8F6XdmoxDXNUG36XIhnh86krU/edit) an exercise in precomputing maps  
* [Parser Pitfalls](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42304,,all) keep the RMS parser from misbehaving  
* [Land generation in Age of Empires II](https://www.dropbox.com/scl/fi/gmk0lmwsknu8mlssgd2mb/LandStyles_explained_jan19.docx?rlkey=pbizy742b6xi5vldxzfx17mkb&dl=1) a detailed look at land generation  
* [creating new forest-types using User-Patch](http://aok.heavengames.com/cgi-bin/aokcgi/display.cgi?action=ct&f=28,44447,,30) upgrade forests with UP  
* [All About Cliffs](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42261,,30) more than you ever wanted to know about cliffs  
* [Custom Beaches](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42302,0,all) use the new beach terrains in your map  
* [Weather Effects with UserPatch 1.5](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42296,,all)  
* [Unequal Player Starts](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=26,42259,0,all) and [Unequal Player Starts \- part 2](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=st&fn=26&tn=42283&st=recent&f=26,42283,0,0) create asymmetric starts  
* [Random Map Advanced Skills](http://www.hawkaoe.net/bbs/forum.php?mod=viewthread&tid=139741) (in Chinese)  
* [AoE2Map Snippets](https://snippets.aoe2map.net/) a collection of useful bits of code (many for UP effects)  
* [Modifying Starting Resources](https://www.aoezone.net/threads/random-map-scripting-regicide-inconsistency-adjusting-starting-resources-enabling-custom-gamemode-selection-and-more.144894/) (specifically for custom UP regicide)   
* [Everything is Regicide with with UserPatch 1.5](https://hszemi.de/2017/09/everything-is-regicide-with-userpatch-1-5/) combine regicide with other game modes  
* [https://eso-community.net/viewtopic.php?p=436182](https://eso-community.net/viewtopic.php?p=436182) XS scripting  
* [https://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct\&f=4,44731,,30](https://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=4,44731,,30) XS scripting  
* [https://www.hawkaoe.net/bbs/thread-147206-1-1.html](https://www.hawkaoe.net/bbs/thread-147206-1-1.html) XS scripting

## **Example Scripts** {#example-scripts}

You can also open up any existing map script and take a look.  A lot can be learned by modifying an existing map and observing the effects of your changes. 

* The original [Random Map Scripting Guide (RMSG)](http://aok.heavengames.com/blacksmith/showfile.php?fileid=11773) by Ensemble Studios (the same one you can find in your game directory) contains a commented version of **Coastal**.  
* The **classic AoC versions** of the official maps can be found in [this mod](https://www.ageofempires.com/mods/details/21859/), and are much more simple to read than the new DE versions of the official maps.  Do **NOT** start out with modern tournament versions of maps, (especially not from Arabia or any of the Red Bull Wololo maps).  
* The **ES** maps (Ensemble Studios custom maps) are also good choices to look at.  They are found in [this mod](https://www.ageofempires.com/mods/details/398091/) and [this one](https://www.ageofempires.com/mods/details/409484/).  
* In the Appendix you will find [Simplified Standard Objects Generation](#simplified-standard-objects-generation) with a parsed down version of the DE objects generation.    
* Reference\\Scripting\\Examples within your UserPatch install directory contains three scripts to showcase the functionality of Userpatch 1.5

## **Syntax Highlighting** {#syntax-highlighting}

Getting an RMS syntax highlighter for your text editor of choice will help you spot typos and generally improve the scripting experience.  The community has syntax highlighters for numerous text editors, most of which have not been updated since DE was released in 2019\.

### **Notepad++**

* [RMS syntax for Notepad++](http://aok.heavengames.com/blacksmith/showfile.php?fileid=13247) \- updated 2025

### **VIsual Studio Code**

* [AoE2 RMS Check](https://marketplace.visualstudio.com/items?itemName=anda.rms-check-vscode) \- updated 2020  
* [AoE2 XS Scripting](https://marketplace.visualstudio.com/items?itemName=Divy.vscode-xs) (not RMS) \- updated 2025

### **Vim**

* [vim-aoe2-rms](https://github.com/SiegeEngineers/vim-aoe2-rms) \- updated 2019

### **IntelliJ**

* [RMS plugin](https://plugins.jetbrains.com/plugin/10628-rms-plugin) \- updated 2018

### **Sublime Text**

* [AoE2 Random Map Scripting](https://github.com/mangudai/sublime-text) \- updated 2017

### **Word**

* [RMS Creator](http://aok.heavengames.com/blacksmith/showfile.php?fileid=8023) \- updated 2014

### **PSPad**

* [RMS Toolkit](http://aok.heavengames.com/blacksmith/showfile.php?fileid=7921) \- updated 2006

## **Miscellaneous Utilities**

* [Image to rms](https://image-to-rms.aoe2.se/) \- a fun utility to turn an image into a map script  
* [Mod Directory](https://mods.aoe2map.net/) \- browse and download DE mods without using the official site   
* [RMS in Racket](https://github.com/Erbenos/aoe2-rms) and the [Documentation](https://github.com/Erbenos/aoe2-rms)

# 

# **Appendix** {#appendix}

## **DE Update Changelogs**  {#de-update-changelogs}

Updates/changes/fixes/bugs (relevant to map scripting) from all DE updates are listed here for easy reference.

[**The Last Chieftains Update (February 2026\)**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-169123/)

* Added 3 new [civilizations](#civilizations) (Mapuche, Musica, Tupi) and reworked the Inca.  
* Reworked the dock and added new ships to change the naval combat triangle.  
* Added a number of South American [animals and plants](#objects):  
  * JAVELINA receives new graphics and has food reduced to 300 (previously was identical to the wild boar in all but name)  
  * TREE\_GREEN\_OAK  
  * TREE\_MONKEY\_PUZZLE  
  * TREE\_BRAZILWOOD  
  * TREE\_WAX\_PALM  
  * TAPIR (huntable like boar)  
  * CAPYBARA (herdable)  
  * GUANACO (huntable)  
  * SNAKE (predator that moves randomly across the map, can swim, and deals bleed damage)  
  * CONDOR (bird)  
  * CAIMAN (predator with charge attack)  
  * BLACK\_PANTHER (predator)  
  * FLAMINGO (bird)  
  * RHEA (huntable)  
  * PAPAYA\_TREE (125 food)  
  * ALPACA (player controlled; can autoscout)  
  * WILD\_ALPACA (no food)  
  * PINEAPPLE\_BUSH (125 food)  
  * Whale (id 2625\) (1000 gold; can be gathered by fishing ships)  
  * Howler Monkey (id 2585\) (animated scenery, like the panda rock)  
* Some other notable objects:  
  * Settlement (id 2556\) (universal drop off point)  
  * Gunpowder Keg (id 2606\) (75 hp; explodes when destroyed)  
  * Fort Wall (id 2678\) (tall palisade [wall](#walls) with 2500 hp)  
  * War dogs (id 2611 and 2612\)  
* Added [strings](#language-string-ids) in the language file for renaming animal to the following names:  
  * \#const STRING\_EMU 21330  
  * \#const STRING\_DINGO 21278  
  * \#const STRING\_ALLIGATOR 21285  
  * \#const STRING\_LEOPARD 21333  
  * \#const STRING\_CHEETAH 21334  
  * \#const STRING\_WARTHOG 21335  
  * \#const STRING\_BUSHPIG 21336  
  * \#const STRING\_URIAL 21337  
  * \#const STRING\_DOG 21338  
* Added new [terrains](#terrains):  
  * SOUTH\_AMERICAN\_FOREST  
  * BLACK\_WALKABLE  
  * WEEDS\_WATER  
* Added a new [cliff type](#cliff-types): CT\_TERRACE  
* Added new [attributes](#attribute-constants):  
  * \#const ATTR\_ADD\_ARMOR\_TYPE 160   
    * Adds the specified armor class with a value of 0\.  
  * \#const ATTR\_ADD\_ATTACK\_TYPE 161  
    * Adds the specified attack class with a value of 0\.  
  * \#const ATTR\_CHARGE\_TARGET 162  
  * \#const ATTR\_SIZE\_CLASS 163  
    * Controls garrison type properties:  
    * 0: Legacy object\_group-dependent behavior.  
    * 1-8: Specific garrison type corresponding to each garrison type.  
    * CIVILIAN  
    * INFANTRY  
    * CAVALRY  
    * RELIGIOUS  
    * LIVESTOCK  
    * SIEGE  
    * SHIPS  
    * UNUSED (reserved for garrison type flag 128\)  
    * Other values: Garrisoning disabled for the unit; the garrison button should not appear for the unit on UI and the hotkey needs to be inactive.  
* Fixed an issue in the scenario editor where [3D water](#water_definition-watertype) and [beach waves](#enable_waves-showwaves) would persist across multiple generations causing display issues when these settings were enabled.  
* Fixed an issue where [base\_terrain](#base_terrain-terraintype) would not default to GRASS if no base\_terrain was specified.  
* Fixed certain Gaia buildings resetting to Western European architecture with [make\_indestructible](#make_indestructible).  
* Added a new blast attack level 32: Combined with Flag 128, creates damage in a cone rather than a line.  
* Added a new Flag 8 to Disable Attribute:  
  * Object will not appear on the UI if train limit is reached.  
  * Train Limit attribute now functions on buildings.  
* Added a new objreplacement.json file to enable civilization-specific object replacements for RMS.  
  * Uses the following parameters:  
    * object\_id  
    * technology  
    * technology\_state  
    * required\_attribute  
    * replacement\_attribute  
    * excluded\_computer\_players  
    * replacement\_object  
    * chance  
    * replacement\_rate

[**December 2025 Update**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-162286/)

* Chickens and hares now have 75 food instead of 65  
* Added 9 new random maps (Crownwood, Dorothea Quarry, Glacis, Hengehold, Loch Ness, Rampart, Stonefront, Thames, Vulpine)  
* Added eyecandy (stonehenge, nessie, RoyalAlbertHall \- no associated object)

[**Chronicles: Alexander the Great Update (October 2025\)**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-158041/)

* Added pre-defined constants for all the [color corrections](#season-types) and [water color corrections](#water-definitions).  
* Added constants for the [civilizations](#civilizations).  
* Added pre-defined constants for [animals](#objects) and [terrains](#terrains) from the prevision update.  
* Added new DLC content, including 3 new civilizations (Macedonians, Thracians, Puru) and the following objects that might be useful for map scripting:  
  * Peacocks (2537) as an un-pushable hunt source with 85 food.  
  * Owls (2490) as a bird.  
  * Beached whales (2457) as scenery.  
  * Greek Commander Tent Dropsite (2405) as a universal resource drop off point.  
* Added walkable black terrain (129), where pathfinding isn't buggy.  
* Allowed modifying the following unit attributes by Effect Amount, Modify Attribute trigger effect and technologies in data with the IDs:   
  * Train Locations Entry Mod (158) – allows to specify the index of the Train Location structure to be modified or queried from the Train Locations array for the associated attributes (Train Location ID, Button ID, Train Time, Hotkey ID). Defaults to 0, otherwise has the same behavior as the Damage Sprite index attribute.  
  * Train Locations Total Num (159) – allows to obtain or resize the length of the Train Location array. When resizing to a larger size, will duplicate the values for the last entry. Otherwise has the same behavior as the Damage Sprite number attribute.  
* Units no longer have a single train location, but a list of train locations.   
  * To change the train location of a unit, you now have to give the index of the list entry that you want to change.   
  * To remove a train location, you set the list size smaller than it originally is (and possibly have to edit the remaining entries as well if it's not the last entry that you want to remove).  
  * To add a new train location, you set the list size one higher than it originally is and then edit the (new) last entry.  
  * You can also use the "multiply attribute" operation on the Entry Mod attribute to insert/delete an entry at a specific index.  For example if you have 5 entries and you want to delete the 3rd one, you use "multiply attribute" on entry mod with \-3 and that specific element will be gone.  
    * Insert entry: mul with 0, 1, 2, …  
    * Delete entry: mul with \-1, \-2, \-3, ... (or "Divide" with 0, 1, 2, ... in Scenario Triggers)  
    * So no need to resize and repopulate the rest of the list.  
  * In a similar way, you can use mul attribute with 32767 to always insert an entry at the tail, even when you don't know the current size of the array, and automatically set the index marker to newly made element.  
  * This works for both Damage Sprites modding and Train Locations modding.  
  * The changes do not impact any maps, as the default train location index is 0, which is equivalent to the behavior it had before where you don't call specific train location indexes.

[**Summer 2025 Update**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-153015/)

* Constants no longer get rounded to integer values when used in [math expressions](#math-expressions).  
* The `%` (integer modulo) math operation will no longer crash the game when used with a floating-point value between `-1` and `1` as the right operand.   
  * Using this operation with `0` as the right operand will now return the left operand rounded towards zero (truncated).  
* Fixed an issue where the land and amphibious placeholder objects couldn’t be placed on unbuildable land terrains.  
* Fixed an issue which caused gaia units to not be affected by [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) commands if [set\_gaia\_civilization](#set_gaia_civilization-civnumber) was used in the script.  
* Allowed use of float-format values in land generation commands: [land\_position](#land_position-%x-%y), [land\_percent](#land_percent-%), [left\_border](#left_border-%), [right\_border](#right_border-%), [top\_border](#top_border-%), [bottom\_border](#bottom_border-%), [circle\_radius](#circle_radius-%radius-variance).  
* Added **KEEP\_MODS\_AFTER\_CRASH** launch parameter to keep the mods enabled if the previous session has crashed.  
* The map icon is now shown on the loading screen.  This does not work by default with custom map icons, but it might be possible to mod the loadingscreen xaml to make it work?  
* Random map seed is now displayed in the Objectives screen in single player and finished multiplayer games.  
* New commands and attributes:  
  * [set\_circular\_base](#set_circular_base) \- land origins can be circular now\!  
  * [avoid\_other\_land\_zones](#avoid_other_land_zones-distance) \- keep objects confined to a specific land\!  
  * [water\_definition](#water_definition-watertype) \- specify color correction and wave style for 3D water  
  * [create\_object\_group](#create_object_group-groupname-{) & [add\_object](#add_object-objecttype-%-}) \- create a pool of objects from which to choose individuals from.  
  * [land\_conformity](#land_conformity-%)  
    * Accepts one integer parameter with values from \-100 to 100\. The higher the value, the more the additional tiles set by land\_percent or number\_of\_tiles conform to the base\_size of the land, therefore not creating huge deviations from the original shape. Negative values actively discourage the behavior.  
    * Currently buggy; avoid using since it may get changed.  
  * [create\_connect\_land\_zones](#create_connect_land_zones-zonenumber1-zonenumber2-{-attributes-}) \- generate connections between lands with specific zones.  
  * [generate\_mode](#generate_mode-mode) \- allow randomly placed lands to generate anywhere, including in the corners.  
  * [spacing\_to\_specific\_terrain](#spacing_to_specific_terrain-terraintype-distance) \- avoid specific terrains during terrain generation.  
    * The patch notes say you are limited to using this 4 times, but this is NOT true.  
* New [terrains](#terrains):  
  * Grass, Flowers 1 (122)  
  * Grass, Flowers 2 (123)  
  * Snow (Soft) (124)  
  * Snow (Soft), Light (125)  
  * Snow (Soft), Strong (126)  
  * Ice (Soft) (127)  
  * Ice, Navigable (26) was given a unique terrain texture.  
* New [animals](#objects):  
  * Added a new type of huntable animal which holds 35 gold and can be gathered without dropping the resources:  
    * Red Fox (1955)  
    * Arctic Fox (1958)  
  * Added new small unpushable huntable animals:  
    * Hare (2098, 2099\)  
    * Arctic Hare (2100)  
  * Added a new herdable animal:  
    * Llama B (white variation) (1963)  
  * Added a new predator animal:  
    * Arctic Wolf (1965)  
* Animal changes:  
  * Wild Chicken  
    * HP changed from 5 → 3  
  * Crocodile  
    * Receives \+5 charge attack with 30 seconds recharge  
    * Running speed changed from 1.05 → 0.885  
  * Snow Leopard and Jaguar  
    * Running speed changed from 1.05 → 1.19  
  * Dire Wolf  
    * No longer buggy  
    * HP 50  
    * Attack 4  
    * Regeneration rate 10  
  * Rabid Wolf  
    * No longer buggy  
    * HP changed from 30 → 20  
    * Attack changed from 5 → 3  
    * Deals lasting damage to its targets (-15 HP/min for 20 seconds)  
    * Receives black glow particle for visual distinction  
  * Komodo Dragon  
    * Deals lasting damage to its targets (-6 HP/min for 15 seconds)  
    * Running speed changed from 1.05 → 0.885  
  * Brown Bear  
    * HP changed from 25 → 30  
  * Polar Bear  
    * HP changed from 25 → 30  
    * Attack changed from 3 → 4  
* Food from animals killed by Military or Buildings no longer spoils and can now be gathered by Villagers.  
* Animals, terrains, trees, oysters, placeholder objects for random maps, and some eye candy objects which were added in previous patches, are now available in Return of Rome.  
* Allowed researching economy technologies in Lumber and Mining Camps and Mule Carts when the buildings are owned by civilizations that don’t have access to them (for example when players start with a Mule Cart or convert it from Armenian or Georgian players).  
* The ES maps have been reworked into official maps (except for Sherwood Heroes & The Unknown, both of which are removed).  Old versions are available in [this mod](http://www.ageofempires.com/mods/details/409484/), or [this mod](https://www.ageofempires.com/mods/details/398091/).  
* Added several new maps: Aquarena, Sardis, Stranded, Mired, Border Dispute, Chaos Pit, Murkwood, Forest Breach (special map)  
* Significantly reworked the following maps: Bogland, Cenotes, Kilimanjaro, Mongolia, Mountain Pass, Oasis.  
* New [attributes](#attribute-constants):  
  * \#const ATTR\_SPECIAL\_ABILITY 81  
  * \#const ATTR\_IDLE\_ATTACK\_GRAPHIC 82  
  * \#const ATTR\_HERO\_GLOW\_GRAPHIC 83  
  * \#const ATTR\_GARRISON\_GRAPHIC 84  
  * \#const ATTR\_CONSTRUCTION\_GRAPHIC 85  
  * \#const ATTR\_SNOW\_GRAPHIC 86  
  * \#const ATTR\_DESTRUCTION\_GRAPHIC 87  
  * \#const ATTR\_DESTRUCTION\_RUBBLE\_GRAPHIC 88  
  * \#const ATTR\_RESEARCHING\_GRAPHIC 89  
  * \#const ATTR\_RESEARCH\_COMPLETED\_GRAPHIC 90  
  * \#const ATTR\_DAMAGE\_GRAPHIC 91  
  * \#const ATTR\_SELECTION\_SOUND 92  
  * \#const ATTR\_SELECTION\_SOUND\_EVENT 93  
  * \#const ATTR\_DYING\_SOUND 94  
  * \#const ATTR\_DYING\_SOUND\_EVENT 95  
  * \#const ATTR\_TRAIN\_SOUND 96  
  * \#const ATTR\_TRAIN\_SOUND\_EVENT 97  
  * \#const ATTR\_DAMAGE\_SOUND 98  
  * \#const ATTR\_DAMAGE\_SOUND\_EVENT 99  
  * \#const ATTR\_COMMAND\_SOUND 132  
  * \#const ATTR\_COMMAND\_SOUND\_EVENT 133  
  * \#const ATTR\_MOVE\_SOUND 134  
  * \#const ATTR\_MOVE\_SOUND\_EVENT 135  
  * \#const ATTR\_CONSTRUCTION\_SOUND 136  
  * \#const ATTR\_CONSTRUCTION\_SOUND\_EVENT 137  
  * \#const ATTR\_TRANSFORM\_SOUND 138  
  * \#const ATTR\_TRANSFORM\_SOUND\_EVENT 139  
  * \#const ATTR\_RUN\_PATTERN 140  
  * \#const ATTR\_INTERFACE\_KIND 141  
  * \#const ATTR\_COMBAT\_LEVEL 142  
  * \#const ATTR\_INTERACTION\_MODE 143  
  * \#const ATTR\_MINIMAP\_MODE 144  
  * \#const ATTR\_TRAILING\_UNIT 145  
  * \#const ATTR\_TRAIL\_MODE 146  
  * \#const ATTR\_TRAIL\_DENSITY 147  
  * \#const ATTR\_PROJECTILE\_GRAPHIC\_DISPLACEMENT\_X 148  
  * \#const ATTR\_PROJECTILE\_GRAPHIC\_DISPLACEMENT\_Y 149  
  * \#const ATTR\_PROJECTILE\_GRAPHIC\_DISPLACEMENT\_Z 150  
  * \#const ATTR\_PROJECTILE\_SPAWNING\_AREA\_WIDTH 151  
  * \#const ATTR\_PROJECTILE\_SPAWNING\_AREA\_LENGTH 152  
  * \#const ATTR\_PROJECTILE\_SPAWNING\_AREA\_RANDOMNESS 153  
  * \#const ATTR\_DAMAGE\_GRAPHICS\_ENTRY\_MOD 154  
  * \#const ATTR\_DAMAGE\_GRAPHICS\_TOTAL\_NUM 155  
  * \#const ATTR\_DAMAGE\_GRAPHIC\_PERCENT 156  
  * \#const ATTR\_DAMAGE\_GRAPHIC\_APPLY\_MODE 157  
  * It is worth noting that when assigning sound\_event attributes, the new bitCastToFloat function now has to be called (in xs)  
  * For damage sprites, ATTR\_DAMAGE\_GRAPHICS\_ENTRY\_MOD works as a position marker.  You can change it to an index within the current array of damage sprites. Defaults to the last element.  
  * When modifying ATTR\_DAMAGE\_GRAPHIC, ATTR\_DAMAGE\_GRAPHIC\_PERCENT or ATTR\_DAMAGE\_GRAPHIC\_APPLY\_MODE, the element at the current marker index will be modified.  
  * When used with MUL\_ATTRIBUTE, ATTR\_DAMAGE\_GRAPHICS\_ENTRY\_MOD will perform insertion or deletion of an entry at the index specified (edited)  
  * values 0-254 will insert a new empty entry at that index  
  * values \-1--255 will delete an entry at that index  
  * ATTR\_DAMAGE\_GRAPHICS\_TOTAL\_NUM resizes the array, inserting empty entries if larger and (if reducing size below current position) setting the marker at max valid index 

[**The Three Kingdoms Update (April 2025\)**](https://www.ageofempires.com/news/a-sneak-peek-at-new-content-coming-to-age-of-empires-ii-definitive-edition/)

* [Math expressions](#math-expressions) to use [\#const](##const-constant-identifier) to store numbers and perform simple calculations.  
* New attribute for objects: [require\_path](#require_path-deviation).  
* [min\_distance\_to\_players](#min_distance_to_players-distance) no longer applies a minimum distance to all lands.  
* [create\_elevation](#create_elevation-maxheight-{-attributes-}) can now go up to 16\.  
* [enable\_tile\_shuffling](#enable_tile_shuffling) is now actually useful to prevent predictable resource spawns in cases where [find\_closest](#find_closest) is being used with [set\_circular\_placement](#set_circular_placement).  
* The following commands can currently directly accept floating-point values:  
  * [terrain\_cost](#terrain_cost-terraintype-cost)  
  * [guard\_state](#guard_state-objecttype-resourcetype-resourcedelta-flags)  
  * [effect\_amount](#effect_amount-effecttype-type-attributetype-amount)  
  * [effect\_percent](#effect_percent-effecttype-type-attributetype-%)  
* New [objects](#objects). Notably the following:  
  * Huntable chickens (unpushable) with 65 food: WILD\_CHICKEN\_A, WILD\_CHICKEN\_B, WILD\_CHICKEN\_C  
  * Herdable chickens with 65 food: CHICKEN\_A, CHICKEN\_B, CHICKEN\_C  
  * ARGALI as a new standard huntable with 140 food.  
  * New predators: BLACK\_BEAR, POLAR\_BEAR, ARABIAN\_WOLF  
  * New wild animals (no food): WILD\_HORSE\_B, WILD\_HORSE\_C, WILD\_HORSE\_D, WILD\_HORSE\_E, WILD\_MONKEY, WILD\_PENGUIN  
  * New trees: LUSH\_BAMBOO\_TREE, ASIAN\_PINE\_TREE, PEACH\_BLOSSOM\_TREE, WILLOW\_TREE, ASIAN\_MAPLE\_GREEN\_TREE, ASIAN\_MAPLE\_AUTUMN\_TREE  
  * Felled trees: FELLED\_TREE, FELLED\_TREE\_BAOBAB, FELLED\_TREE\_BAMBOO, FELLED\_TREE\_LUSH\_BAMBOO  
  * New permanent stumps: BAMBOO\_STUMP, BAOBAB\_STUMP, LUSH\_BAMBOO\_STUMP  
  * New constants for existing objects: FIRE\_TOWER, CRUSADER\_KNIGHT  
  * Idle villagers for use with [Empire Wars](#empire-wars-\(de-only\)): idle male villager 1875, idle female villager 1876  
  * New temporary map revealers: Small (4 LOS) 1872, Medium (10 LOS) 1873, Large (20 LOS) 1874  
* Dedicated placeholder objects:  
  * On-grid generic 1543  
  * On-grid land 1544  
  * On-grid amphibious 1545  
  * On-grid naval 1546  
  * On-grid water 1547  
  * Off-grid generic 1902  
  * Off-grid land 1905  
  * Off-grid amphibious 1909  
  * Off-grid naval 1912  
  * Off-grid water 1921  
* New [terrains](#terrains): PALM\_GRASS\_FOREST (existing, but now has a const), LUSH\_BAMBOO\_FOREST, YELLOW\_SHALLOW\_WATER, YELLOW\_SHALLOW, YELLOW\_DEEP\_WATER, several pasture terrains  
* New [cliff type](#cliff-types) (limestone cliffs).  
* New [color correction](#season-types) types.  
* New [attributes](#attribute-constants): ATTR\_OBSTRUCTION\_TYPE, ATTR\_BLOCKAGE\_CLASS, ATTR\_SELECTION\_EFFECT, ATTR\_ATTACK2\_GRAPHIC, ATTR\_DAMAGE\_REFLECTION, ATTR\_FRIENDLY\_FIRE\_DAMAGE, ATTR\_REGENERATION\_HP\_PERCENT, ATTR\_BUTTON\_ICON\_ID, ATTR\_SHORT\_TOOLTIP\_ID, ATTR\_EXTENDED\_TOOLTIP\_ID, ATTR\_HOTKEY\_ACTION, ATTR\_CHARGE\_PROJECTILE\_ID, ATTR\_AVAILABLE\_FLAG, ATTR\_DISABLED\_FLAG, ATTR\_ATTACK\_PRIORITY, ATTR\_INVULNERABILITY\_LEVEL, ATTR\_GARRISON\_FIREPOWER  
* Two new official random maps, and the code for Nomad, Black Forest and Arena has been rewritten. New [included files](#including-other-files) used by the more recently updated maps.  
* Added "quickstart" (9 villager) versions of the most popular maps.

[**Battle for Greece Update (October 2024\)**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-128442/)

* Added many new [objects](#objects) for the new DLC:  
  * 3 new [civilizations](#civilizations) (unranked and single player only) with a unique antiquity tech tree that significantly overhauls water gameplay in particular.  2 new architecture styles.  
  * OYSTERS as a gold source that can be placed on water and amphibious terrains and can be gathered from by villagers and fishing ships.  This is the only new object which has a predefined constant.  
  * The Mouflon (id 2340\) as a new deer-equivalent.  
  * A large number of new decorative gaia objects.  
* Added the ANTIQUITY\_MODE [conditional](#conditionals), which checks for the antiquity mode lobby setting that enables trading for wood. Many of the official maps have been updated to check for this conditional to decide whether to generate oysters.  
* Added the CT\_MARBLE to get marble cliffs using [cliff\_type](#cliff_type-clifftype).  
* Full Tech Mode technology attribute flag 26 added, which restricts the tech to trigger only when the Antiquity Mode lobby flag is active.  
* Type technology attribute flags 32 and 33 added, the options are now as follows:  
  * 0: Normal technologies  
  * 2: Shows research progress in the age up bar  
  * 32: Building specific upgrade, will only apply the effects to the building it is researched in, and can be researched at multiple instances of the research location separately  
  * 33: Repeatable technology, can be researched as long as it is available, even if already researched  
* Technology cost deduction type flag 2 added, this will only remove a local resource stored on an individual building (paired with Type flag 32\)  
* Added object Store Mode type 16, which stores the resource as a local resource in that individual copy of the object (used for individual building upgrades)  
* Technology effect types 200 and 201 added, with the following effects:  
  * 200: Set attribute value for the local building where the tech applying this effect was researched from  
  * 201: Add/subtract from an attribute for the local building where the tech applying this effect was researched from  
* Additional effects added to the unit Aura Task (Task type 155). These are parameters for the “Search Wait Time” field, with the following effects:  
  * 116: Increase melee armor of nearby objects  
  * 117: Increase pierce armor of nearby objects  
  * 113: Increases conversion resistance of nearby objects  
* Linked Techs describe techs that are associated in some way. They are defined in linkedTechs,json. There are three types:  
  * Mutually Exclusive Techs – when one tech is researched, the other linked techs will be disabled  
  * Toggleable Techs – allows you to “enable” one tech in a group of technologies  
  * Cycle Techs – cycle through a list of techs, applies effects of selected tech and disables the others  
* Eras were added to eras.json. Eras allow defining overrides for a civilization. You can override age icons, tech descriptions, and which techs are available in full tech mode. You add the specified era as an option within civilizations.json.  
* New “speed charge” attack task added, as task 133\. For this to work, the unit’s “Special Ability” field must be set to 3\. This task uses the following parameters:  
  * Work Value 1: Minimum distance from the target for the speed up to start  
  * Work Value 2: Maximum distance from the target for the speed to start  
  * Work Range: Multiplier on the unit speed while charging  
  * Work Flag 2: This must be set to 2001 for the task to work

[**April 2024 Update**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-111772/)

* All scouting units can now use the Auto Scout functionality instead of just the starting one.  
* Fixed an exploit where one could avoid cracked terrain bonus damage by constructing and deleting a farm before constructing a building on the cracked terrain.  
* Empire Wars Only: Huns now start without both the \-100 wood penalty and the pre-generated houses.  
* Added eleven new maps that have been created for the Red Bull Wololo: El Reinado tournament

[**Victors and Vanquished Update (March 2024\)**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-107882/)

* [Map sizes](#map-sizes) reworked.  New conditionals were added to match the in-game names but the legacy conditionals still work as well.  
  * The names of in-game map size options now display their base dimension.  
  * Changed the name of the map size with 240 tiles dimension from Giant to Huge.  
  * Added `MORE_MAP_SIZES` launch parameter to unlock new map sizes in Editor and Lobbies: Miniature \[80\], Giant \[252\], Massive \[276\], Enormous \[300\], Colossal \[320\], Incredible \[360\], Monstrous \[400\]. Note that most standard random maps may not correctly support the new map sizes yet.  
* The game can now boot directly into the Scenario Editor if the `EDITOR` launch parameter is specified. This can be combined with other parameters (e.g. `EDITOR LAUNCH_GAME_VARIANT=AOE1`).  
* The game will no longer crash when clicking on certain gaia objects (neutral market, granary etc.) while having the extended unit stats option enabled. (unlisted update)  
* Resources tracking player stats (such as P1 Kills, Razed by P3, etc.) now support Gaia, and have been relocated to the 300-499 range.  
* The x256tech script has been updated to its final version, and a variant called x9tech is now available.

[**The Mountain Royals Update (October 2023\)**](https://www.ageofempires.com/news/preview-age-of-empires-ii-definitive-edition-update-95810/)

* [**cliff\_type**](#cliff_type-clifftype) \- Added the new cliff\_type parameter for cliff generation, which allows selecting the type of the cliffs to be used on the map. Available options: CT\_GRANITE (default setting), CT\_DESERT, CT\_SNOW.  
* Units and other objects (such as resources) are now able to be placed under the TC without the need for placeholder objects.  
* Added second variations (different rotations) to all 3 Pavilions.  
* Added smaller Bridge A/B pieces, allowing more control over the bridge shape.  
* New DLC objects  
  * Note that giving a fortified church to players via the map script will not let them research or train anything there.  
  * Armenians get a free relic with their first fortified church.  **On maps with 0 relics** (ex. forest nothing), **relic spawn can be turned off by disabling tech 957 in the map script**.  Otherwise Armenians can get an easy relic win.  
* Value of Resource 270 now determines the repair cost of siege weapons and ships.  
* Value of Resource 271 now determines the repair cost of buildings.  
* Value of Resource 272 now allows modifying the damage received by own units when attacked from higher elevation.  
* Value of Resource 273 now allows modifying the damage received by own units when attacked from lower elevation.  
* Allowed military units to have conversion ability if they have conversion tasks and the value of resource 279 for the player is higher than 0\. The conversion button will appear on the 15th button ID in the command panel; the hotkey can be modified in Military Units hotkey group. The conversion range of military units is controlled by Work Range value in their conversion tasks plus the value of resource 280\. Value of Resource 281 determines the conversion success chance per conversion round. Value of Resource 282 determines the faith recharge rate after a successful conversion.  
* Units can now be spawned garrisoned if at the moment of spawning the value of resource 283 for the player is higher than 0\.  
* Allowed military units to heal other units similar to Monks if they have heal tasks.  
* Added new Combat Ability attribute flag 64 which allows the unit with power up tasks to power up itself (receiving power up from the units set in the power up tasks). If the unit has several power up tasks, all except the first task need to have Auto Search attribute set to 1\.  
* Allowed making objects with solid obstruction (for example buildings) passable by setting their Unit Size Z attribute to 0\.


[**June Update (2023)**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-87863/)

* Added a new flag 4 for Blast Attack Level attribute which can disable friendly damage for ranged units with blast attack.  
* Undocumented updates at some point prior to June 2023:  
  * [zone](#zone-zonenumber) 99 no longer crashes the game  
  * [color\_correction](#color_correction-colorcorrectiontype) works again  
  * [create\_actor\_area](#create_actor_area-x-y-identifier-radius) now no longer has the limitations where it only worked with player objects belonging to player 1  
  * actor areas with a radius of 0 can now be correctly placed in if [set\_tight\_grouping](#set_tight_grouping) is used.  

[**Return of Rome Update (May 2023\)**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-83607/)

* **Romans civilization available with purchase of Return of Rome DLC.**  
* DE\_GAME\_ROME and DE\_GAME\_AGE2 to check for AoE1 vs AoE2.  
* SOLID\_FARMS to check for the lobby option of the same name in AoE1.  
* New regional unit: Dromon (anti-building siege warship).  
* Previously existing Centurion and Legionary units have been renamed into Imperial Centurion and Imperial Legionary.  
* The area healing effect (used by Caravanserai and Stronghold unique technology) no longer stacks from several effect-providing buildings next to each other.  
* [nomad\_resources](#nomad_resources) parameter now reimburses the Town Center’s cost (with the cost bonuses taken into account) instead of always adding 275 wood and 100 stone to the starting resources.  
* **GAZELLE** (id 1796\)  – a new prey animal unit (like a deer)  
* The behavior of predator animal class units is now controlled by Combat Level attribute: 1: boar-like, 4: wolf-like.  
* Added new attributes to control previously hardcoded properties:  
  * ATTR\_MIN\_CONV\_MOD (adds to the minimum time to convert the unit).  
  * ATTR\_MAX\_CONV\_MOD (adds to the maximum time to convert the unit).  
  * ATTR\_CONV\_CHANCE\_MOD (reduces the chance to convert the unit per conversion roll).  
  * ATTR\_FORMATION\_CATEGORY (0: not using formation, 1: mobile, 2: body, 3: ranged, 4: long ranged, 5: protected).  
  * Formation Spacing (controls the spacing between units when in formation).  
  * ATTR\_AREA\_DAMAGE (multiplier to the percentage of blast damage the non-directly targeted units receive if positive value, fixed number damage if negative).  
    * Removed Blast Attack Level attribute flags 4, 8, 16, 32 as their functionality is now handled by the new Blast Damage attribute.  
* Allowed modifying several more unit attributes by Effect Amount, Modify Attribute trigger effect and technologies in data. Check tooltips in Advanced Genie Editor for more information about them.   
  * ATTR\_CAN\_BE\_BUILT\_ON (see AGE).  
  * ATTR\_FOUNDATION\_TERRAIN (see AGE).  
  * Graphic IDs ATTR\_ATTACK\_GRAPHIC, ATTR\_STANDING\_GRAPHIC, ATTR\_STANDING2\_GRAPHIC, ATTR\_DYING\_GRAPHIC, ATTR\_UNDEAD\_GRAPHIC, ATTR\_WALKING\_GRAPHIC, ATTR\_RUNNING\_GRAPHIC, ATTR\_SPECIAL\_GRAPHIC.  
* ENABLE\_TECH and GAIA\_ENABLE\_TECH used by Effect Amount (ID 7, \-8 for gaia) has been **replaced** by SPAWN\_UNIT and GAIA\_SPAWN\_UNIT, which functions similarly to the data version of this effect type. MODIFY\_TECH can now be used instead of ENABLE\_TECH.  
* MODIFY\_TECH effect is now able to ATTR\_SET\_STATE of technology. It can be used to disable, enable, force enable or research the specified technology ID.  
* ATTR\_RESEARCH added.  
* Relic-requiring technologies are no longer hardcoded to IDs 699-703 (used by the Lithuanian cavalry attack bonus). To receive this functionality a technology needs to have its first cost type set to Relics Captured.  
* The unit cost addition (multiplying the cost attributes by \-1) or removal (multiplying the cost attributes by \-2) can now be used by technology effects in data.  
* Data mods are now better supported, including these changes which relate to rms:  
  * It is now possible to define custom random map pools through maps.json in data mods.  
  * Mod-specific loading symbols can now be defined for random maps in the string 8739\.  
  * It is now possible to include widgetui/morematerials.json in a non-data mod which will add material definitions on top of the original materials.json file.  
* **The ice beach terrain (ID 37\) now uses a unique texture.**  Ice shallows and solid ice still share a texture.


[**April Update (2023)**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-81058/)

* [**override\_map\_size**](#override_map_size-sidelength) **\- adjust the map size to anything in the range 36-480.**    
  * This is used by the following official maps to make them one size larger: Archipelago, Islands, Migration, Team Islands, Fortress, Budapest, Pacific Islands, and Sandbank   
* [generate\_for\_first\_land\_only](#generate_for_first_land_only) \- used on the official double and triple TC maps to only generate one king.  
* [set\_facet](#set_facet-facetnumber) \- to manually pick a frame/rotation/appearance for an object.  
* It is now possible to update all your created mods in-game if you have more than 50 mods.

[**August Update (2022)**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-66692/)

* Added the new [**set\_building\_capturable**](#set_building_capturable) RMS parameter, in order to enable Battle Royale building behavior (allowing the building to be captured many times) in other game modes (without having to upgrade from a monument).  
* New Red Bull Wololo tournament maps added (Shoals and Morass).  
* Removed reaction distance modifier for predator animals depending on difficulty and made it so that predator animals always find villagers within 6 tiles and other units within 4 tiles. Easiest difficulty on scenarios and campaigns will still use 4 tiles.  
* Importing Local Mods doesn’t break Subscribed Mods anymore.  
* XS files now transfer correctly on either Subscribed or Local Mods (but still don't work for spectators).

[**April Update (2022)**](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-61321/)

* [beach\_terrain](#beach_terrain-terraintype) \- place custom beaches in [create\_terrain](#create_terrain-terraintype-{-attributes-}) commands when the created terrain borders water.  
* [**set\_circular\_placement**](#set_circular_placement) \- changes [min\_distance\_to\_players](#min_distance_to_players-distance) and [max\_distance\_to\_players](#max_distance_to_players-distance) to use the circular (Euclidean) distance, rather than a square radius.  
* [min\_distance\_to\_map\_edge](#min_distance_to_map_edge-distance) \- keeps objects away from the edge of the map.  
* [find\_closest\_to\_map\_center](#find_closest_to_map_center) \- place the object on the closest free tile to the center of the map.  
* [find\_closest\_to\_map\_edge](#find_closest_to_map_edge) \- place the object on the closest free tile to the edge of the map.  
* ATTR\_SET\_STACKING\_RESEARCH\_CAP \- Set a limit on the number of times techs can be stacked when ATTR\_SET\_STACKING is active.  
* ATTR\_FOG\_FLAG \- set the fog visibility of an object.  0 Not visible, 1 Always visible, 2 Visible if alive, 3 Inverted visibility, 4 Check doppelganger  
* Added 1 new [terrain](#terrains) \- palm forest on grass  
* Added new DLC [objects](#objects)   
* ATTR\_GARRISON\_TYPE has new flags: 16: livestock, 32: siege units, 64: ships  
* Added ATTR\_SET\_HOTKEY, ATTR\_STORAGE2\_VALUE, ATTR\_STORAGE3\_VALUE, ATTR\_OCCLUSION\_MODE, ATTR\_RADIUS\_3, ATTR\_MAX\_CHARGE, ATTR\_RECHARGE\_RATE, ATTR\_CHARGE\_EVENT, ATTR\_COMBAT\_ABILITY, ATTR\_ATTACK\_DISPERSION, ATTR\_PROJECTILE2\_ID, ATTR\_BLOOD\_ID, ATTR\_HIT\_MODE, ATTR\_VANISH\_MODE, ATTR\_PROJECTILE\_ARC, ATTR\_POPULATION  
* ATTR\_CHARGE\_TYPE new options: 3: charge area attack, 4: agility  
* ATTR\_COMBAT\_ABILITY new attribute to control several combat unit properties: 1: ignore melee and pierce armors of the targeted unit, 2: resist armor-ignoring attacks, 4: damage the targeted unit’s armor (Obuch ability), 8: attack ground ability, 16: bulk volley release (siege units, kipchaks)  
* ATTR\_TRAITS has new flags: 8: transformable unit, 16: scout unit  
* ATTR\_PIECE controls the constructable building ID for units with trait flag 4, transform unit ID for units with trait flag 8  
* Added new flag 128 for ATTR\_BLAST\_LEVEL attribute which limits the blast attack area of the unit to the direction it is facing when attacking  
* [enable\_tile\_shuffling](#enable_tile_shuffling) added for [create\_object](#create_object-objecttype-{-attributes-})  
* It is no longer necessary to first record a game in order to open it with [CaptureAge](#captureage)  
* [force\_nomad\_treaty](#force_nomad_treaty) no longer causes recorded games to go out of sync  
* Khmer no dropsite farmers bonus is now controlled by resource 96  
* The amount of Town Centers which are allowed to be constructed before they are enabled by technology is now controlled by Early Town Center Limit resource (ID 218\)  
* Starting scout unit ID is now controlled by resource 263  
* Added new resources which can enable secondary incomes (wood, food, stone) from trade and relics

[**January Update (2022)**](https://www.ageofempires.com/news/aoe-ii-de-update-58259/)

* [**ignore\_terrain\_restrictions**](#ignore_terrain_restrictions) **\- allow objects to be placed on terrains they normally cannot be placed on.**   
* [**make\_indestructible**](#make_indestructible) **\- make a building unable to be attacked**  
* ATTR\_ATTACK and ATTR\_ARMOR now require multiplying the attack/armor class by 65536 instead of 256

[**November Update (2021)**](https://www.ageofempires.com/news/aoeii_de_update_56005/)

* [**force\_nomad\_treaty**](#force_nomad_treaty) **\- adds a treaty that lasts 5 min or until every player has completed a town center.**  
* [override\_actor\_radius\_if\_required](#override_actor_radius_if_required) \- used to allow folwarks to spawn adjacent to berries in Empire Wars even though they are larger than mills  
* **Added a search box to the map selection screen.**  
* **The map selection screen now allows you to press a letter to jump between maps that start with that letter.**  
* Arabia is now based on the King of the Desert tournament version (and is now a very complicated script to look at)  
* Mod thumbnail images can now be in both PNG and JPG formats.  
* Secondary game modes ([King of the Hill](#king-of-the-hill), [Regicide](#regicide), [Empire Wars](#empire-wars-\(de-only\))) can now be selected from the victory tab in the scenario editor.  (useful for testing)  
* Show simple tooltips for units enabled by [effect\_amount](#effect_amount-effecttype-type-attributetype-amount), which don’t usually show tooltips (e.g. when enabling sheep to be trained in a mill, a tooltip can now show the cost of the unit).  
* Fixed a rare crash in the Scenario Editor when repeatedly generating maps with specific characteristics.

[**October Update (2021)**](https://www.ageofempires.com/news/aoeii-de-update-54480/)

* Feitoria and Trade Workshop productivity now use separate sets of resources (205-208 and 242-245, respectively)  
* The [constants](#resource-constants) for the Trade Workshop resource trickle are now pre-defined  
* More maps from the Red Bull Wololo tournament are now officially part of the game  
* The [min\_connected\_tiles](#min_connected_tiles-amount) parameter now properly works for all players when using [behavior\_version](#behavior_version-versionnumber) 2\.  But it is still buggy overall.


[**Dawn of the Dukes Update (August 2021\)**](https://www.ageofempires.com/news/aoeiide-update-51737/)

* Added [create\_actor\_area](#create_actor_area-x-y-identifier-radius) to create actor areas without creating a (placeholder) object  
* Added 2 new [terrains](#terrains)  
* Mud [terrain](#terrains) is now brown on the minimap (was green)  
* "Fixed a performance issue that occurred during the first few seconds of gameplay on many Random Map Scripts"  
* A new [color\_correction](#color_correction-colorcorrectiontype) (night) is available  
* New [objects](#objects) (units, heroes, buildings) from the DLC are added  
* Arabia terrain and objects generation overhauled

[**July Update (2021)**](https://www.ageofempires.com/news/aoe2de-update-50292/)

* [min\_connected\_tiles](#min_connected_tiles-amount) and [accumulate\_connections](#accumulate_connections) added  
* **Implemented [guard\_state](#guard_state-objecttype-resourcetype-resourcedelta-flags) from UP**  
* ATTR\_SET\_NAME ATTR\_SET\_DESCRIPTION ATTR\_SET\_STACKING added  
* Red Bull Wololo maps added and their Empire Wars standards adopted  
* [**Custom map icons**](#map-icons) **are now possible by just including a png of the same name in the same folder as your map\!**  
* **Direct placement maps no longer break random placement maps in the scenario editor\!**  
* [**set\_avoid\_player\_start\_areas**](#set_avoid_player_start_areas-distance) **now allows using a distance parameter**  
* Fixed a bug where maximum value in [rnd(min,max)](#rnd\(min,max\)) was exclusive if min was 0  
* [actor\_area\_to\_place\_in](#actor_area_to_place_in-identifier) no longer disables [max\_distance\_to\_players](#max_distance_to_players-distance)  
* [force\_placement](#force_placement) in small actor areas no longer produces excess objects  
* [place\_on\_forest\_zone](#place_on_forest_zone) now correctly places buildings larger than 1×1 tiles  
* Packing a Town Center in [Battle Royale](#battle-royale-\(de-only\)) now works correctly and no longer causes a crash.  Also, packed town centers can no longer be unpacked on obstructions  
* Fishing Ships now automatically start working in [Empire Wars](#empire-wars-\(de-only\))  
* Laming straggler trees is no longer possible unless a villager actually begins construction  
* Dolphin can no longer be built on  
* Tatar sheep, Chinese and Mayan villager, and Inca llama spawn bonuses now work correctly on nomad starts in Castle age or higher  
* Sea Walls now generate Sea Gates  
* Scripts using many actor areas will load (slightly) faster  
* Fixed an issue that caused scripts using a small [actor\_area](#actor_area-identifier) to occasionally fail to spawn the desired number of objects.  
* The hero status attribute now controls hero glow. Hero glow now appears for units with full hero status (1) or with the new hero glow flag (64).  
* Added a new Hero Status flag (128) which can invert properties of other Hero Status flags assigned to the unit (except flag 1).  
* The Regeneration Rate attribute now affects units with hero regeneration. The rates from both regenerations sum with each other.  
* The tech modification trigger effects added in our November Update, including Change Technology Name, Change Technology Description, and Enable/Disable Technology Stacking can now be used with the MODIFY\_TECH effect in effect\_amount.

[**April Update (May 2021\)**](https://www.ageofempires.com/news/aoe2de-update-47820/)

* ATTR\_BLAST\_DEFENSE ATTR\_HOTKEY\_ID ATTR\_REGENERATION\_RATE added  
* Added new flags for **Hero Status** attribute to control hero properties individually:  
* **2:** cannot be converted  
* **4:** auto-healing  
* **8:** default defensive stance  
* **16:** protected formation  
* **32:** safe delete confirmation  
* The flags can be combined with each other, or flag **1** can be used to enable full hero status.  
* The **Regeneration Rate** attribute now determines the number of hit points a given unit regenerates in a minute. The Regeneration task in the unit data is no longer required. The Regeneration Rate attribute has no effect for units with Hero Status flag **1** (full hero status) or **2** (auto-healing), which regenerate at the fixed 30 hit points/min rate.  
* Scenario editor should no longer crash when reducing the map size.

[**March Update (2021)**](https://www.ageofempires.com/news/aoe2de-update-46295/)

* **Scenario editor black terrain crashes fixed** (other occasional crashes still occur)  
* [effect\_percent](#effect_percent-effecttype-type-attributetype-%) fixed

[**Lords of the West Update (January 2020\)**](https://www.ageofempires.com/news/aoeiide-update-44725/)

* **Scenario Editor STILL broken \- use the singleplayer to test instead**  
* [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) fully implemented \- please report any bugs you discover.  
* [effect\_percent](#effect_percent-effecttype-type-attributetype-%) implemented \- **But is bugged in that it rounds too early**  
* In [King of the Hill](#king-of-the-hill) games, resource generation via Monuments is now enabled by default.  
  * It can supposedly be turned off by using [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) to disable technology 729, but I have not been able to confirm this.  
  * **You can now remove the monument resources object (1639) from all of your maps, because it is no longer necessary.**  
* [\#includeXS](##includexs-filename) has been added to load .xs scripts for random maps. Official documentation: [.xs scripting in Age of Empires II: Definitive Edition](https://www.forgottenempires.net/age-of-empires-ii-definitive-edition/xs-scripting-in-age-of-empires-ii-definitive-edition); community documentation: [XS Scripting For Beginners](https://divy1211.github.io/AoE2DE_UGC_Guide/general/xs/beginner/)  
* Many new constants were defined, including all the relevant effect constants, and constants for feudal/castle/imperial \-age versions of buildings (see: [Constant Reference](#constant-reference))  
* Two new civilizations added, along with the associated units and objects (see: [Objects](#objects))  
* Great Fish (Marlin) can no longer be deleted by Dock foundations


[**Anniversary Update (Nov 2020\)**](https://www.ageofempires.com/news/aoe2de-update-42848/)

* Empire Wars standard villager distribution changed (less on farms), and sheep removed  
* [behavior\_version](#behavior_version-versionnumber) command added  
* [Conditionals](#conditionals) for starting age added  
* Scenario Editor broken \- use the singleplayer to test instead  
* [Battle Royale](#battle-royale-\(de-only\)) game mode implemented, along with one new terrain.


[**August 2020 Update**](https://www.ageofempires.com/news/aoe2de-update-40220/#)

* The map seeds from recorded games can now be used to generate the same map in the Scenario Editor.

[**May 2020 Update**](https://www.ageofempires.com/news/aoe2de-update-37650/#)

* The [number\_of\_tiles](#number_of_tiles-amount) and [land\_percent](#land_percent-%) commands no longer create larger lands than intended. (This affected a few standard maps, such as Arena.)

[**April 2020 Update**](https://www.ageofempires.com/news/aoe2de-update-36906/)

* Maps using [resource\_delta](#resource_delta-amount) will now accurately display HP bars over resources.  
* Increased the limit of objects and lands that can be generated through RMS from **99** to **100,000**.  
* Added [**enable\_balanced\_elevation**](#enable_balanced_elevation) command to improve hill generation in Random Map Scripts.  
* Added [**effect\_amount**](#effect_amount-effecttype-type-attributetype-amount) to modify resource values (such a starting resource) through RMS.

[**February 2020 Update**](https://www.ageofempires.com/news/aoe2de-update-35584/#)

* Capture the Relic: The game will no longer spawn a second Monastery if the map has already spawned one for a player.  
* Capture the Relic: Fixed an issue where Monasteries could spawn into the map with a “more on-fire than intended” amount of health.  
* [Regicide](#regicide): Will now properly adjust resource numbers based on whether the host chooses Low, Standard, or High resources. (Infinite is still infinite.)  
* [**assign\_to**](#assign_to-assigntarget-number-mode-flags) command has been added. This can be used to assign a land to a player, color, or team in combination with [direct\_placement](#direct_placement).  
* The Random Map game mode can now be detected using the RANDOM\_MAP identifier.  
* One big change for the modding community is the ability for users to publish their mods as Unlisted: An Unlisted mod is not publicly available for users to find and download. It will, however, download automatically when a user joins a lobby where the mod is being run.

[**January 2020 Update**](https://www.ageofempires.com/news/aoe2de-update-34699/#)

* [King of the Hill](#king-of-the-hill): The monument now generates resources for the controlling player.  
* Sudden Death can now be used as an identifier for custom RMS scripts.  
* Random maps can now place buildings on terrains without terrain restrictions.  
* Random maps now generate the correct Gate types for all Wall types.  
* Capture the Relic: Custom Nomad scripts will now allow the player to build a Monastery if the map doesn’t start with one.  
* Testing Random Map Scripts in the scenario editor now works correctly when teams are set using diplomacy settings.  
* A new command [**avoid\_cliff\_zone**](#avoid_cliff_zone-distance) has been added to help prevent objects from appearing too close to cliffs. The distance can be set by using the same format as the [avoid\_forest\_zone](#avoid_forest_zone-distance) command.  
* Fixed an issue where setting [land\_percent](#land_percent-%) to 100 would occasionally fail to generate land on all available tiles. (For example, this would sometimes result in random patches of water on Highland.)  
* The command, [set\_scaling\_to\_player\_number](#set_scaling_to_player_number), now works correctly when a map is generated in the scenario editor.  
* The command, [**circle\_radius**](#circle_radius-%radius-variance), now supports a secondary value to define the variance of the circle. For example, circle\_radius 20 1 would create a circle with radius 20 and variance 1\.  
* The file **random\_map.def** now includes several new terrain constants:  
  * ICYSHORE  
  * DLC\_WETROCKBEACH  
  * DLC\_GRAVELBEACH  
  * DLC\_WETBEACH  
  * DLC\_REEDSBEACH  
  * MEDITERRANEAN\_FOREST  
  * CYPRESS\_TREE  
  * ITALIAN\_PINETREE  
  * OLIVE\_TREE

## **AoC Color Palette**

![][image9]

## **Magic Numbers**

A few noteworthy numbers.

9320 \- the maximum number of objects/clumps that can be scaled to map size without breaking for ludicrous map size.

32768 \= 2^15 \- the maximum unit HP.  
Also the maximum amount of resources per node (pre-DE)  
Also the maximum value that can be used in [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) (pre-DE).

16777216 \= 2^24 \- the maximum value that can be accurately stored with [\#const](##const-constant-identifier) in DE.

2147483647 \= 2^31 \- the maximum amount of resources per node in DE (with [resource\_delta](#resource_delta-amount)).

4294967296 \= 2^32 \- the maximum [terrain\_cost](#terrain_cost-terraintype-cost) that seems to change connection behavior.

\-949671966 \- a number that gives a highly regular pattern for [clumping\_factor](#clumping_factor-factor) (lands) due to unknown (algorithmic) reasons.

## **DE Constant Translations**

The lead random map scripter at Forgotten Empires is Czech, consequently some of the constants used might not make sense to an English speaker.  Below are the main shared constants used by the standard maps (and defined in **F\_seasons.inc** so that they can vary for each season.)

* HERDABLE\_A: close sheep or other convertible animals  
* HERDABLE\_B: further sheep or other convertible animals  
* LURABLE\_A: Boar or similar animal that can be lured  
* LURABLE\_B: Boar or similar animal that can be lured  
* HUNTABLE: Deer or other passive huntable animals  
* PREDATOR\_A: wolf or aggressive animal  
* PREDATOR\_B: wolf or aggressive animal  
* BIRDS\_A: a hawk or other type of bird  
* BIRDS\_B: a hawk or other type of bird  
* MELKARYBA: small fish, ie. shore fish or box turtles  
* FISH\_A: a type of standard fish (225 food)  
* FISH\_B: a type of standard fish (225 food)  
* KERICEK: berry or fruit bushes  
* VODA: water   
* MELCINA: shallows  
* CESTA: path/road  
* WOODIES: primary forest  
* WOODIES\_B: secondary forest  
* WOODIES\_C: tertiary forest  
* LAYER\_A: main terrain  
* LAYER\_B: secondary terrain (used for patches)  
* LAYER\_C: tertiary terrain (used for patches)  
* LAYER\_E: further land terrains  
* LAYER\_F: further land terrains  
* STRAGGLER: individual tree  
* BLANKOBJECT: invisible placeholder used to help spread out resource generation

## **Evil Fog Terrain Texture Specifications**

This information concerns the evil fog terrain (ID 69\) texture, added in DE for Battle Royale. The information below is from the developer StepS.  It is not relevant for random map scripting, but could be useful if you wish to make a terrain texture mod.

* there are several thresholds for alpha  
* maximum opaqueness is 0.75 (192/256) that is the dark background  
* maximum alpha for the cracks is \<0.5 (127/256) that are filled with blood  
* meaning, 128-192 are interpreted as something that does not need to be filled with blood, yet still needs red fog treatment  
* 0-127 meaning it is filled with blood  
* I have a tool that converts a grayscale DDS into this with configurable white threshold  
* where white is background, black foreground  
* (in the process everything becomes opacity levels of black)  
* basically you have two levels, the background in the 128-192 alpha range and  the foreground in 0-127

[white\_to\_corruption\_alpha.exe](https://www.dropbox.com/scl/fi/7uehr4po1lrkpv7ou6p0n/white_to_corruption_alpha.exe?rlkey=fkisy4jy0af3zcynldd1kgwlx&dl=1)  
[testtexture.dds](https://www.dropbox.com/scl/fi/t3m8trw7im8evq085tb72/testtexture.dds?rlkey=9lvvs46zdfsvlfbv3crkjjytg&dl=1)

* it supports only the dds in that format and no mipmaps  
* you can specify white threshold, that means values of white after a certain maximum will be flattened to the max of the "background" range  
* basically white level of 255 (default threshold) means it will become 192, aka the background  
* while anything below 255 will be divided by 2, to become part of the 0-127 alpha, aka the blood  
* if the threshold is set at lower values that means higher whites are all flattened to 192  
* If someone wants to reimplement this conversion it's really simple. Basically do something like this on every pixel in the DDS  
  a \= r \< threshold ? r / 2 : 192;  
  r \= 0;  
  g \= 0;  
  b \= 0;  
* you can experiment with spreading the bg across the 128-192 range too

## **Temporary Map Location**

In AoC and HD, maps are transferred from the host to the client and end up in the main random maps folder within your game directory.  The advantage of this is that you can easily find any custom map you ever played on.  The disadvantage is that you will get a desync if your map has the same name but is different from the host's version.

In DE, maps are instead transferred to AppData\\Local\\Temp\\AOE2DE\_Temp\\resources\\\_common\\random-map-scripts where they are only stored until you exit the game.

## **String Dump from the exe**

This information may or may not give some insight into how the random map generator code actually works internally:  
[String dump from the exe](https://docs.google.com/document/d/1TktXHUg33JfjRyiR-skhs8vSRj-4fGGkneJErckyzD8/)

## **Non-Functional Syntax**

These things were discovered by searching the **non-localized-key-value-strings-utf8.txt** file in HD/DE.  None of these appear to do anything, based on what is currently known.  If you discover anything, please let me know\!  
**\#undefine**  
**\#include**  
**min\_distance**  
**max\_distance**  
**set\_position**  
**percent\_of\_land**

## **Balanced Elevation Comparison** {#balanced-elevation-comparison}

![][image10]  
Courtesy of T-West

## **Circle Radius Comparison** {#circle-radius-comparison}

![][image11]  
Courtesy of T-West

## **Special Note for WololoKingdoms HD** {#special-note-for-wololokingdoms-hd}

Some of the existing terrains are changed.  The predefined constants have been updated, but if you are defining manually (with [\#const](##const-constant-identifier)), you will need to address it manually yourself.  See also [WololoKingdoms Terrain Conversions](https://github.com/SiegeEngineers/WololoKingdoms#terrains)

* Terrain 11 (formerly dirt2) is now mangrove shallows, but you can use terrain 27 (foundation dirt) to get the same look.  
* Terrain 38 (formerly snow road) is now cracked dirt, but terrain 33 is now snow road, so you can use that.  
* Terrain 33 (formerly snow dirt) is now snow road but you can use terrain 36 (foundation snow) to get the same look.  
* Terrain 20 (formerly oak forest) is now mangrove forest, but you can use terrain 10 (forest) to get the same look.  
* Terrain 16 (formerly cliff grass) is now baobab forest, but you can use terrain 0 (grass) for the same look, or pick a new terrain of your choice.  
* Terrain 41 (formerly buggy and unused) is now acacia forest.

## **Zipped Random Maps (UP Only)**

UserPatch 1.5 allows players to create ZR maps.  These are zip files containing an rms, as well as potentially a scenario (scx) and/or custom terrain textures (in the slp format).  This allows you to create "Real World"-style maps for UserPatch.  The scenario takes the place of the land generation section and can be used to place terrains and objects as well.  The rms then acts on the scenario.  This is only supported on the UserPatch.

### **UP ZipRmsFiles Documentation**

(from \\Reference\\Scripting\\ZipRmsFiles.txt within your [UserPatch](http://userpatch.aiscripters.net/guide.html#) install directory)

;--------------------------------------  
; Zip Random Map Script Notes  
;--------------------------------------  
To create a valid zip-rms (ZR) file, please note the following:  
\- you must include 1 valid rms text file  
\- you can include 1 scx file if this will be a Real World Map  
\- you can include any terrain override slps between 15000.slp and 15049.slp  
\- add all of these files into a zip file with no compression (store)  
\- there should be no folder paths for files within the zip file structure  
\- name the zip file "ZR@YourMapName.rms" (change extension from .zip to .rms)  
\- the ZR@ prefix is required for the game to load a zip-rms file  
\- place the new rms file into your Random folder (or Script.RM for expansions)  
\- select it from the Custom map list and play the game as usual

To generate the rms zip with the 7zip command line tool, 7z.exe:  
\- 7z.exe a \-mx0 \-tzip "ZR@YourMapNameHere.rms" your-map.rms your-map.scx 15000.slp 15002.slp

;--------------------------------------  
; Custom Real World Map Notes  
;--------------------------------------  
To create a real world map zip-rms, please note the following:  
\- the rms file should not have \<LAND\_GENERATION\> unless direct\_placement is used  
\- the direct\_placement system is provided by default for all custom real world maps  
\- if direct\_placement is used, please see below for \<LAND\_GENERATION\> details  
\- the scx file should have 1 town-center per player to set starting positions  
\- you can only generate the rms part of ZR@ maps in the scenario editor  
\- for King of the Hill, you can place a gaia monument on the scx map  
\- trees and other gaia objects like gold can be placed on the scx map  
\- other than town-centers, no player objects should be placed on the scx map  
\- players are placed randomly if the Team Together option is unchecked  
\- players are placed sequentially (first is random) with Team Together checked  
\- you must use Team Together if less than 8 starting positions are defined

To have proper team placement for 1v1, 2v2, 3v3, or 4v4 games:  
\- enable Team Together to place players sequentially (first location is random)  
\- alternate team numbers on the setup screen: 1, 2, 1, 2, 1, 2, 1, 2  
\- to support all team setups, place players in the scx like this:

\_\_3\_\_  
\_5\_7\_  
1\_\_\_2  
\_8\_6\_  
\_\_4\_\_

;--------------------------------------  
; Direct Placement Notes  
;--------------------------------------  
To use direct\_placement in the rms of a real world map:  
\- include a \<LAND\_GENERATION\> section in your rms file  
\- do not include a town-center for each player in your scx file  
\- under \<LAND\_GENERATION\>, add this: base\_terrain REAL\_TERRAIN  
\- use assign\_to\_player and land\_position to place each player with create\_land  
\- use X\_PLAYER\_GAME consts like 8\_PLAYER\_GAME with "if" to adjust the layout

\#const REAL\_TERRAIN \-1

\<PLAYER\_SETUP\>  
    direct\_placement  
    ai\_info\_map\_type BLACK\_FOREST 0 0 0

\<LAND\_GENERATION\>  
    base\_terrain REAL\_TERRAIN

if 2\_PLAYER\_GAME  
    create\_land  
    {  
   	 land\_percent 2  
   	 base\_size 6  
   	 assign\_to\_player 1  
   	 land\_position 25 25 /\* toward the left of the map \*/  
    }  
    create\_land  
    {  
   	 land\_percent 2  
   	 base\_size 6  
   	 assign\_to\_player 2  
   	 land\_position 75 75 /\* toward the right of the map \*/  
    }  
endif

### **Screenshot of how to create a Zipped RMS**

![][image12]  
[Link to the full-sized image](https://www.dropbox.com/scl/fi/3pz40evs6enf9acaf3638/ZippingZRmaps.png?rlkey=xk09y4e5tkwynv0p3sddwul3z&dl=1)

## **Miscellaneous Links**

Additional outdated links can be found archived in this [post](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=28,42485,,365)

### **Older Lists and Spreadsheets**

Will be missing info on DE

* [Terrain Reference Sheet](https://www.dropbox.com/s/9rsyu7ph2u6m0oc/Terrain%20Reference%20Guide.zip?dl=0)  
* [Terrain Names Spreadsheet](http://aok.heavengames.com/blacksmith/showfile.php?fileid=12226)  
* [Definitive Constants List](http://aok.heavengames.com/blacksmith/showfile.php?fileid=12000)  
* [Advanced Constant Numbers List](http://aok.heavengames.com/blacksmith/showfile.php?fileid=8724)  
* [Complete Constant Lists](http://aok.heavengames.com/blacksmith/showfile.php?fileid=5810)

### **Older Guides**

Dated, and may no longer be accurate

* [New RMS Stuff](https://docs.google.com/document/d/1eXRO5ZoSwrVn_rwyVx4k3FhAmqBwRVVzs95OPyIOrd0/edit) a temporary doc that I made to cover all the things that were new in DE  
* Checking your map [Long version](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=4,35724,0,all) [Short version](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=4,35725,0,all)  
* RMS Step by Step Tutorial \- archived [here](https://web.archive.org/web/20101120092111/http:/dgdn.net/dgdn.php?id=3&cat=article_pages&heading_ID=1&cat_ID=3) and copied [here](http://www.yantri.net/aoe/rms.html)   
* [How Connection Generation Really Works](https://web.archive.org/web/20010817031735/http:/www.crosswinds.net/~bryantighe/aok/howcon.html) (archived)  
* [RMS Mountain Making Tips](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=28,39054,30,all)  
* Random Map Scripting Q & A by: Dr. Greg Street (ES\_Deathshrimp), Conquerors Lead Designer \- archived [part 1](https://web.archive.org/web/20021205231557/http:/www.ensemblestudios.com/openjournal2/story/0905001739.shtml) and [part 2](https://web.archive.org/web/20021205231557/http:/www.ensemblestudios.com/openjournal2/story/0905001739.shtml)  
* [More undocumented RM scripting commands](http://aok.heavengames.com/cgi-bin/forums/display.cgi?action=ct&f=28,40974,,all)  
* [New RMS Guide](http://aok.heavengames.com/blacksmith/showfile.php?fileid=5792) (outdated)  
* [Updated New RMS Guide](http://aok.heavengames.com/blacksmith/showfile.php?fileid=12178) (outdated, but still relevant for HD/UP1.4)

## **Terrain Replacement Example Image**

Using repeated terrain replacement to get rid of small terrain patches:  
![][image13]

# 

# **RMS Effects in detail**

This is a planned new chapter that will go into detail about the usage of [effect\_amount](#effect_amount-effecttype-type-attributetype-amount) and [effect\_percent](#effect_percent-effecttype-type-attributetype-%) in modifying all of the possible [attributes](#attribute-constants), and provide examples.  For now, take a look at: [Attributes \- AoE2DE UGC Guide](https://ugc.aoe2.rocks/general/attributes/attributes/)

WORK IN PROGRESS

ATTR\_CREATE\_SDESC\_ID  
\[desired string ID\] \- 20000 to get the value you need

ATTR\_ATTACK  
ATTR\_ARMOR  
256\*class ID of the armor/attack you want to change