import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{n as t,r as n,t as r}from"./app-header-QLr_AIxS.js";import{n as i,t as a,w as o}from"./use-navigation-BowceSWu.js";import{B as s,Rt as c,_i as l,at as u,et as d,f,tt as p,vt as m}from"./hooks-Bl2LIl0k.js";import{t as h}from"./LeftOutlined-BiN3RJku.js";import{t as g}from"./empty-BO1Grygk.js";import{t as _}from"./feature-flags-CqgwAK0Q.js";import{t as v}from"./markdown-vEYuK1eX.js";import{t as y}from"./text-input-DuKmoPnG.js";var b=e(l(),1),x={id:`building`,title:`Building a Hero`,topics:[{id:`hero-list`,title:`Your heroes`,summary:`Finding, organising and hiding heroes.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-list-BC7KcLhw.png`,content:`
The **Heroes** screen lists every hero you've made. Click a hero to open their [hero sheet](#/help/hero-sheet).

**Folders**: if you've built a lot of heroes, you can group them into folders - one for each campaign, say. Set a hero's folder on the **Details** page of the [hero builder](#/help/hero-details). Each folder gets its own tab at the top of the screen, showing how many heroes it holds.

**Active heroes**: each hero has an eye icon. Click it to hide a hero you aren't playing at the moment - perhaps a retired character, or someone who's sitting this adventure out. The folder tab then shows how many of its heroes are active ("3 of 5"). Only active heroes are counted in the [party overview](#/help/party), and only active heroes in the director's party take part in encounters.

**Search**: use the search box in the header to find a hero by name.

The **Add** button lets you create, import or generate a hero; see [Creating a hero](#/help/hero-create).
`},{id:`hero-create`,title:`Creating a hero`,summary:`New, random, premade, or imported.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-create-DvQY4Bc8.png`,content:`
Click **Add** on the Heroes screen. You have four options:

* **Create a New Hero** opens the [hero builder](#/help/hero-builder) with a blank hero.
* **Import Hero Files** loads heroes that were exported from Forge Steel (\`.ds-hero\` files). You can pick several files at once.
* **Generate a Random Hero** makes a complete hero with random choices throughout - handy for an NPC, or when someone forgets their character sheet.
* **Use a premade example** expands to show a set of ready-to-play heroes. Pick one and it's added to your list as a full hero you can play or edit.

New heroes are added to whichever folder you're currently looking at.
`},{id:`hero-builder`,title:`The hero builder`,summary:`Building a hero step by step.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-builder-BQSoOGkK.png`,content:`
The hero builder takes you through making a hero in the same order as the rulebook. The tabs along the top are the steps:

* **Start** - which sourcebooks to use. See [Choosing sourcebooks](#/help/hero-sourcebooks).
* **Ancestry**, **Culture**, **Career**, **Class** and **Complication** - pick one of each from the list. Once something is picked, its features appear underneath, along with any choices you need to make (skills, languages, abilities and so on).
* **Selections** - choices that don't belong to a single step, such as skills and languages that several features grant.
* **Details** - your hero's name, portrait and folder. See [Name, portrait and folder](#/help/hero-details).

Each tab shows its state underneath its name - whether it still needs something from you, or is done - so you can see at a glance what's left to do. Complications are optional.

On each step:

* **Random** picks something for you, if you haven't picked anything yet.
* **Unselect** clears what you picked, so you can choose again.

When you're done, click **Save Changes**. **Cancel** throws away your changes.

To change a hero later, open them and click **Edit** in the header. When your hero gains a level, you don't need the builder: see [Leveling up](#/help/hero-level-up).
`},{id:`hero-sourcebooks`,title:`Choosing sourcebooks`,summary:`Using third-party or homebrew content for a hero.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-sourcebooks-4wJnC7zk.png`,content:`
The **Start** page of the hero builder lists every sourcebook the app knows about. Only the content in the sourcebooks you switch on here is offered when you build the hero.

The official sourcebooks are on by default. If you want to use **third-party** content, or **homebrew** your director has given you, switch its sourcebook on here first - otherwise its ancestries, classes, kits and so on won't appear in the lists.

If your director has sent you a sourcebook file, you can import it from this page too.

You can change a hero's sourcebooks later, without opening the builder, from **Options** on the hero sheet. See [Hero options](#/help/hero-options).

The Start page also explains each step of creating a hero, if you're new to the game.
`},{id:`builder-ancestry`,title:`Choosing an ancestry`,summary:`Your hero's species, and the traits you buy with ancestry points.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/builder-ancestry-DvFw2fEw.png`,content:`
The **Ancestry** page of the [hero builder](#/help/hero-builder) lists every ancestry in your hero's sourcebooks - dwarf, high elf, human, orc, and so on. Each one shows its description and its traits. Use the search box in the header to narrow the list, or click **Random** to let the app pick.

Click an ancestry to choose it. Its features then appear on the left, and anything you need to decide appears on the right under **Choices**.

**Signature traits** are features every member of the ancestry has; you don't need to do anything about them.

**Purchased traits** are bought with **ancestry points**. The number of points you have is shown on the ancestry, and each trait shows its cost. Pick traits until your points are spent; the tab shows the step as incomplete until you have.

Some ancestries have extra choices. A **revenant**, for instance, chooses the ancestry they had in their former life, and some traits let you pick a damage type or a skill.

Changed your mind? Click **Unselect** to clear the ancestry and pick another. Anything you chose for it is forgotten.

Your ancestry also suggests [cultures](#/help/builder-culture): the cultures typical of your ancestry are listed first on the Culture page.
`},{id:`builder-culture`,title:`Choosing a culture`,summary:`Where your hero grew up: environment, organization and upbringing.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/builder-culture-dfwzzB39.png`,content:`
A hero's culture is made of three aspects - their **environment** (nomadic, rural, secluded, urban or wilderness), their **organization** (bureaucratic or communal) and their **upbringing** (academic, creative, labor, lawless, martial or noble). Each aspect gives you a skill, and the culture gives you a language.

The **Culture** page offers cultures in three groups:

* **Your Ancestry** - the culture typical of your hero's ancestry, with its three aspects already chosen.
* **Ancestral Cultures** and **Professional Cultures** - the sample cultures from the rulebook.
* **Bespoke Cultures** - build your own. Give the culture a name, then pick an environment, an organization and an upbringing yourself.

Once you've picked a culture, its features appear, and the **Choices** panel asks you for the language and skills it grants. Skills you already know from elsewhere are shown, so you don't pick one twice.

If none of the cultures on offer is quite right - say, an elf who grew up in a city - choose **Bespoke** and pick the three aspects yourself. The button beside the name box suggests a name.

Cultures are also in the Library - switch on **Include cultures from ancestries** there to see each ancestry's typical culture alongside the others. See [Library categories for heroes](#/help/library-hero-content).
`},{id:`builder-career`,title:`Choosing a career`,summary:`What your hero did before adventuring, and the incident that changed it.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/builder-career-C_yCfRJP.png`,content:`
Your hero's career is what they did before they became a hero - an agent, an artisan, a farmer, a soldier, a watch officer, and so on.

Pick a career from the **Career** page. Each career grants some combination of:

* **Skills** and **languages**.
* A **perk**.
* **Renown**, **wealth** and **project points**.

Anything you need to choose shows up under **Choices**, on the right.

Every career also has a list of **inciting incidents** - the event that set your hero on the road to adventure. Click **Choose an inciting incident** to pick one from the career's list. It's purely for your story, so pick whichever inspires you; it's shown on your hero sheet as a reminder.

You can change your career, and your inciting incident, at any time by opening the builder again.
`},{id:`builder-class`,title:`Choosing a class`,summary:`Class, level, characteristics, subclass and class choices.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/builder-class-HNfJ_Y3a.png`,content:`
Your class is the biggest decision you'll make. The **Class** page lists every class in your hero's sourcebooks; click one to choose it. Once you have, the page shows the class's choices, grouped by level. Each group is marked once everything in it has been chosen.

**Class Choices** come first:

* **Level** - the level your hero is starting at. You can change it here at any time. If your hero has enough XP to gain a level, an **Advance to level** button appears.
* **Characteristics** - your class gives you a 2 in its **primary characteristics**. (A few classes let you choose which characteristics are primary first.) Then choose an **array** - the set of values for your other characteristics - and then one of the ways of arranging it. The X button beside the heading clears your characteristics so you can start again.
* **Subclass** - most classes have one: a conduit's domains, a fury's aspect, a tactician's doctrine and so on. Click the button to choose one. Its features are added to your hero automatically.

Then come the choices for **Level 1**, **Level 2** and so on, up to your hero's level. These are things like your **kit** (or for a conduit, your **domains**), your **signature ability**, the **heroic abilities** you'll use, **perks**, and any other options a class feature gives you. Click a choice to see the options, and pick from the list.

Most of the time, you don't need to come back here to level up: see [Leveling up](#/help/hero-level-up).
`},{id:`builder-complication`,title:`Choosing a complication`,summary:`An optional twist in your hero's background.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/builder-complication-DPAhBqBS.png`,content:`
A **complication** is an optional part of your hero's backstory - something strange that happened to them, with both a **benefit** and a **drawback**. You don't have to take one; leave the **Complication** page empty, and the step is still treated as complete.

If you'd like one, pick it from the list, or click **Random** and see what fate has in store. Some complications have their own choices (a skill, a language, an item); they appear under **Choices**.

Some complications take a bit of explaining at the table; you can always find the full text on the hero sheet, alongside your ancestry, culture and career.
`},{id:`builder-selections`,title:`Skills and languages`,summary:`The Selections page: every skill and language choice in one place.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/builder-selections-C0cNbMtl.png`,content:`
Lots of different features give you skills and languages - your culture, your career, your class, perhaps your complication. Rather than hunting for each choice, use the **Selections** page of the hero builder to make them all in one place.

The page has two lists, **Skills** and **Languages**, grouped the way the rulebook groups them (crafting, exploration, interpersonal, intrigue and lore skills, for example). The heading shows how many you've chosen out of how many you can choose, and shows a tick once you're done.

* Click a skill or language to choose it. The app works out which of your features it counts towards.
* Click it again to give it back.
* Skills and languages you already know from elsewhere are shown as chosen, and can't be removed here.
* Anything you're not allowed to choose - because none of your remaining choices allow it - is dimmed.

Hover over a skill to see what it covers.

If you'd rather make each choice separately, switch on **Advanced** at the bottom of the page. You'll then see every skill and language feature individually, with the options it allows.
`},{id:`builder-choices`,title:`Making choices`,summary:`How feature choices work in the builder, and what happens when you change your mind.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/builder-choices-DlF2OSlS.png`,content:`
Lots of features ask you to choose something: a skill, a language, an ability, a kit, a perk, a damage type, an item, a title and so on. Wherever you are in the hero builder, these work the same way:

* A choice you haven't made yet is highlighted as a **warning**, and the tab it's on shows that it still needs your attention.
* Click the choice to see the options. For some (like abilities or kits), each option is shown in full, so you can compare them; for others (like skills), it's a simple list.
* If a feature lets you choose more than one thing, it tells you how many you have left.
* To change a choice, click the X beside it and choose again.

Some features give a different benefit depending on a choice, or let you choose a feature from another list entirely - for instance, a **perk** lets you choose any perk from the lists it allows, and some ancestry traits let you take a trait from a different ancestry.

**Changing your mind**: if you **Unselect** your ancestry, culture, career, class or complication, everything you chose for it is cleared too. Nothing is saved until you click **Save Changes**, so if you change something by mistake, **Cancel** puts your hero back as they were.

**Seeing the numbers**: the lightning button beside an ability (**Auto-calculate damage, potency, etc**) shows it with your hero's characteristics and kit bonuses already worked in, so you can see what it would really do.
`},{id:`hero-details`,title:`Name, portrait and folder`,summary:`The Details page of the hero builder.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-details-TJ5AIM-n.png`,content:`
The **Details** page of the hero builder is where you give your hero their identity:

* **Name** - type a name, or click the lightning button beside the box to pick from some suggestions.
* **Portrait** - choose a picture. It's shown on the hero list, at the top of the hero sheet, and as your hero's token on tactical maps.
* **Folder** - put the hero in a folder to group them with other heroes. See [Your heroes](#/help/hero-list).
* **Tutorial Mode** - for new players; see [Hero options](#/help/hero-options).

If any of your hero's sourcebooks contain **extensions** to your hero's ancestry, class, subclass, kit or domain, they're listed here as well. Switch on the ones you want this hero to use. See [Extensions](#/help/extensions).
`},{id:`hero-tutorial`,title:`Tutorial mode`,summary:`Learning your hero's abilities a little at a time.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-tutorial-B-xLl0F-.png`,content:`
A first-level **DRAW STEEL** hero has a lot of options. If you're new to the game, it can help to start with a few, and add the rest as you get used to them. That's what **Tutorial Mode** is for.

Switch it on from the **Details** page of the hero builder, or from [Hero options](#/help/hero-options) on the hero sheet. Then pick a stage:

* **Stage 1** - no triggered actions, no abilities that cost your heroic resource, no disengage bonus from your kit, and no perks. Just your signature abilities, and the basics.
* **Stage 2** - abilities that cost up to 3 of your heroic resource, and triggered actions, are added. Still no perks.
* **Stage 3** - everything except perks.

Move up a stage whenever you're ready - after the first combat, say, or the first session. Turn Tutorial Mode off to get your hero's full set of options.

Tutorial mode doesn't change your hero; it only hides what you haven't unlocked yet, so you can switch it off at any time.
`}]},S={id:`connected-players`,title:`Connected players`,summary:`Players join your session from their own devices.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-players-DP-0xrTf.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

With **connected players**, each player joins your session from their own phone, tablet or computer. Once they've joined, they can:

* Play a hero from your campaign's party, or bring one of their own; see [Joining a session](#/help/connected-joining).
* Chat with you and with each other, in or out of character; see [Chat](#/help/connected-chat).
* Answer the rolls and questions you put on the table, and take items you offer; see [The table](#/help/connected-table).
* Make rolls, and answer the rolls you ask for; see [Rolls](#/help/connected-rolls).
* See the map you're sharing, move their own hero's mini, and ping squares; see [The shared map](#/help/connected-map).
* Use their hero's abilities, choosing targets on the map; see [Using abilities](#/help/connected-abilities). You apply the results; see [Applying ability results](#/help/connected-outcomes).
* Roll initiative, and end their hero's turn; see [Rolling initiative](#/help/connected-initiative) and [Taking turns](#/help/connected-turns).

Your app is in charge throughout. Players' devices send requests ("move my mini here", "roll this for me", "use this ability on these targets", "end my turn"); your app checks each one, makes every roll, saves the result, and tells everyone what happened.

**Getting started**:

1. Set up a campaign: which folder of heroes is the party, the heroes' level, and which sourcebooks they can use. See [Campaigns](#/help/connected-campaigns).
2. On the Session screen, click **Hosting**, choose the campaign, and click **Start hosting**. See [Hosting a session](#/help/connected-hosting).
3. Send your players the join link.
4. Start a map, and share it with **Sharing**.

Each device connects directly to yours, so it works best when everyone is on wi-fi. If someone can't connect, see [A player can't connect](#/help/faq-connected-players).

Connected players and the [second screen](#/help/second-screen) show the same map, so you can use both: a TV for the people in the room, and their own devices for everyone.
`},C={id:`connected-campaigns`,title:`Campaigns`,summary:`The party, the heroes' level, and the sourcebooks players can use.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-campaigns-_Am5df7_.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

A **campaign** says which heroes your players can play, and which heroes they can bring. To set one up, click **Campaigns** on the Session screen, then click **+**.

* **Party** - a folder of your heroes. These are the heroes players can choose to play. A campaign's party can be empty, if your players are bringing their own heroes.
* **Hero Level** - the level heroes in this campaign are. A player can only bring a hero of this level.
* **Sourcebooks** - the sourcebooks heroes can use. A player can only bring a hero built from these.

While you're hosting a campaign, a hero in its party is **active** exactly when a player is playing it, so the heroes in play are the ones that are active. A hero a player brings is added to the party folder. See [Joining a session](#/help/connected-joining).
`},w={id:`connected-hosting`,title:`Hosting a session`,summary:`Letting players join, keeping track of them, and stopping.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-hosting-CbTQ_hR-.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

To let players join, click **Hosting** on the Session screen, choose a [campaign](#/help/connected-campaigns), and click **Start hosting**. You need a campaign to host: its party are the heroes your players play, and what you put on [the table](#/help/connected-table) is for them.

You get a short **code**. Click **Copy join link** and send the link to your players; or they can go to the app's join page and type in the code. Players need the connected players feature flag switched on too.

The **Hosting** dialog lists everyone who has joined, which hero each of them is playing, and the heroes nobody has chosen yet. A player whose device has gone quiet shows as **Not responding**; they usually come back by themselves.

* **Remove** - disconnects a player and frees their hero. They can't rejoin; the next time you start hosting there's a new code, which anyone can use.
* **Stop hosting** - ends the session. Each player is logged out and told the session has ended, and the chat is cleared. What's on [the table](#/help/connected-table) stays, as it's part of your session; it's there when you host again.

If you close the app, players are told you're away, and wait for you. When you open it again - or if you just reload the page, or your device loses its connection - hosting carries on with the same code, and players reconnect by themselves, still playing the same heroes, with the chat as it was.

**What players see**: only the map or file (an image or PDF) you choose with **Sharing**. Nothing else from your session is sent to their devices. See [The shared map](#/help/connected-map).

**Heroes during an encounter**: if a player's hero is in an encounter you're running, they play the encounter's copy, so the stamina, conditions and so on you change in the encounter reach their device, and their changes reach the encounter.

**X-cards**: a player can send you an X-card from their device, asking for the game to move on from what's happening now. A notice appears at the top of your screen, and stays until you close it. It doesn't say who sent it, and nobody else is told, so you can steer the game elsewhere without anyone having to explain.
`},T={id:`connected-joining`,title:`Joining a session`,summary:`For players: joining, choosing a hero, and keeping it in step.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-joining-CgS9mVR_.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

To join your director's session, open the join link they sent you. (Or go to the join page, and enter the code they give you.) Enter your name, and click **Join**. As you join, the director's app gives you a colour of your own - whichever free colour is easiest to tell apart from everyone else's - and your pings and measures are shown in it, and your [3D dice](#/help/hero-rolls) are made in it. If you drop out and come back, you keep your colour. Your colour is the dot on your hero button at the top. To change it, click that button, and choose another under **Your Colour**; colours other players have are greyed out. Your director sees each player's colour beside their name.

You see the map your director is sharing, if any, what's on [the table](#/help/connected-table), and the chat: this is the **Table** screen. On a phone, the table is a bar above the map; tap **Open** on it to see what's there. Once you've joined, the bar at the bottom of the app has **Table**, to come back here (with a count of anything on the table waiting on your hero), and (once you're playing one) your hero, to see their sheet. To leave, click **Leave**.

At the table you can use your hero's abilities, with **Abilities** at the top (see [Using abilities](#/help/connected-abilities)), and when it's your hero's turn you're told, and can end it (see [Taking turns](#/help/connected-turns)).

**Your hero in play**: double-click your hero's mini on the map to open their panel. **Vitals** has their stamina, recoveries and conditions, and **Resources** their heroic resource and surges - change them here as you play (spend a recovery, gain a surge), and the changes reach your director. **Abilities** lists their abilities. Double-click the mini of a creature your hero controls - a companion or retainer, say - for its vitals and abilities.

**Choosing a hero**: click **Choose a hero** at the top of the page (once you're playing one, this button shows its name).

* Under **From the Director** are the heroes in your director's party. Click **Play** to play one, or **Give up** to stop playing it. A hero someone else is playing says who.
* Under **Your Heroes** are your own heroes. Click **Bring** to add one to the party and play it. It has to be the campaign's level, and only use the campaign's sourcebooks; if it doesn't, it says why. The hero you're playing is listed here too (it's saved to your heroes), with **Update**, which sends the director your copy straight away - though your changes are usually sent by themselves (see below).

**Your hero stays in step**: the hero you're playing is saved to your own heroes, and kept in step both ways while you're connected. Change it on your device (spend a recovery, say), and the change reaches your director; when your director changes it (damage in an encounter, say), the change reaches your copy. If you both changed it at the same time, your director's version is kept, and you're told.

**Safety**: if you'd like the game to move on from what's happening - for any reason - click **Safety** at the top of the page, then **Send an X-card**. Your director is told that a player sent it, but not who, and nobody else is told. You don't need to explain.

**If your page reloads**, or your phone closes it while you're in another app, you rejoin by yourself when you open it again, playing the same hero. If you were choosing an ability's targets, you carry on where you were. To stop rejoining, click **Leave**.

**If your director closes their app**, you're told they're away. Wait, and you'll reconnect by yourself when they're back. When they end the session, you're logged out and told; to join their next session, use the code they give you then.

If you can't connect at all, see [A player can't connect](#/help/faq-connected-players).
`},E={id:`connected-chat`,title:`Chat`,summary:`Talking to everyone, privately, or in character.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-chat-C3sP63Lq.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

While you're [hosting](#/help/connected-hosting), the chat shows alongside the Session screen; players see it alongside the map.

* **To everyone** or **To** someone in particular - a message to one person is only seen by them and by whoever sent it, and has a padlock beside it. The director doesn't see messages between players.
* **As yourself** or **As** your hero, in a language they know - for players who are playing a hero. A message in a language shows as gibberish to anyone whose hero doesn't know it. (The director understands every language.)

Messages show as speech bubbles - yours on the right - with a run of messages from the same person grouped together. Game items appear in the chat too, as boxed cards: rolls (see [Rolls](#/help/connected-rolls)), abilities that have been used (see [Using abilities](#/help/connected-abilities)), and things that happen, such as a hero ending their turn. The chat is a record: when something is put on [the table](#/help/connected-table) it says so, and when it's finished with - everyone has rolled, a poll has ended, the items have been taken - the chat keeps how it turned out.

The chat lasts as long as you're hosting. It's cleared when you stop, and it keeps the last 200 messages.
`},D={id:`connected-table`,title:`The table`,summary:`Things in play until they're dealt with: requests for rolls, polls, item offers, initiative, and the party's hero tokens.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-table-C5FI5DL3.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

**The table** holds what's in play until it's dealt with. The director sees it in a sidebar on the Session screen, above the chat; the sidebar shows while you're hosting, and whenever anything is on the table. Players see it beside the map on the **Table** screen, whenever anything (hero tokens included) is on it. On a phone it's a bar above the map, saying what's on the table and how much is waiting on you; tap **Open** to see it.

* **Requests for a roll** - see [Rolls](#/help/connected-rolls).
* **Initiative** - see [Rolling initiative](#/help/connected-initiative).
* **Polls** and **item offers** - see below.
* **Ability results** for the director to apply - only the director sees these; see [Applying ability results](#/help/connected-outcomes).
* **Hero tokens** - the party's, at the top; see below.

Everyone sees everything on the table (except ability results), with anything waiting on them first and outlined. Things are for heroes, not for players' devices: if a player rejoins on another device, or someone else picks up their hero, what's waiting is still there for that hero. The table is saved with your session, so it's still there if you reload, or stop hosting and start again.

When something is put on the table, the chat says so; when it's finished with, it leaves the table, and the chat keeps how it turned out. The director can take anything off the table early (**Remove**, **End Poll**, **End Offer**, **Stop Waiting**).

**Polls** (directors): click **+** beside **Table**, then **Ask a Question**, to ask the party a question, such as which way they go or when to play next. Write the question and between two and eight answers, and choose which heroes to ask. The player playing each hero chooses one answer, once, by clicking it on the poll's card. Everyone sees how many chose each answer, and who, as the answers come in. Tick **Anonymous** to show only how many chose each answer, never who; players then see the results once the poll ends. A poll ends when every hero you asked has answered, or when you click **End Poll**.

**Hero tokens** belong to the party, not to one hero, and sit at the top of the table. Any hero can spend them: click **Spend**, and choose what for - 2 surges, succeeding on a saving throw you failed, rerolling a test, or (for 2 tokens) regaining stamina equal to your recovery value. They're taken from the party's tokens straight away, the surges or stamina go to the hero, and the chat says who spent what. The director can spend them for any hero (**Spend** lists the party), change how many there are with **-** and **+**, and (while hosting) click **Refresh** at the start of a game session to set them to one for each hero in the campaign's party. Hero tokens awarded for an encounter are added to them.

**Offering items** (directors): click **+** beside **Table**, then **Offer Items**, to hand out treasure, such as three healing potions found in a chest. Add each item and how many of it there are, write a note if you like, and choose which heroes can take them. Players decide between them who gets what: each clicks **Take** on an item's card to take one, and it goes straight into their hero's inventory, ready to use. Everyone sees how many are left and who has taken what. An offer ends when everything has been taken, or when you click **End Offer**.
`},O={id:`connected-rolls`,title:`Rolls`,summary:`Rolling, and asking players for a roll.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-rolls-5vEBJFdi.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

Click **Roll** beside the chat to make a roll everyone can see: a **Power Roll**, a **Saving Throw**, or any **Dice**. Choose an edge or bane, and a modifier if there is one; a player playing a hero can also add one of their characteristics. The director's app makes every roll, so nobody can fiddle the dice.

**Asking for a roll** (directors): click **+** beside **Table**, then **Ask for a Roll**. Choose the roll, the characteristics heroes can add (each player picks one, if you allow more than one), any edges or banes, and which heroes in the party to ask.

The request goes on [the table](#/help/connected-table) as a single card, with a line for each hero you asked. The player playing each hero clicks **Roll** on their line; the edges or banes you set are chosen for them, but they can change them, and their best characteristic of the ones you allowed is picked for them. As each player rolls, their result fills in on everyone's card. Once everyone has rolled (or you click **Stop Waiting**), it leaves the table, and the chat keeps the results.
`},k={id:`connected-abilities`,title:`Using abilities`,summary:`Players use their hero's abilities (or their creatures'), and everyone sees the result.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-abilities-Cg6ZbHRb.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

A player uses their hero's abilities from the **Table** screen. Click **Abilities** at the top to see the hero's abilities, grouped by type (Main Actions, Maneuvers, Triggered Actions and so on), with their heroic resource and surges. Click one to use it.

**Creatures the hero controls**: a hero's companion, retainers and summons can act too. When the hero controls any, the top of the abilities list lets the player choose who's acting; clicking one of their minis on the map does the same. The **Abilities** button then shows who's acting (*Abilities · Wolf*). A creature's abilities cost nothing, and its power rolls use its own characteristics.

A bar appears under the map, showing the ability and who it can target. If you're sharing a map, the player clicks minis on it to choose the ability's targets - each one gets a red ring; click it again to take it off. (While they're choosing, they can't drag their own minis, so a click can't move one by mistake.) They choose any edges or banes, then click **Use and roll** - or **Cancel**. With no map shared, there are no targets to choose, but they can still use the ability.

The director's app makes the power roll, adding the hero's best characteristic of those the ability allows (or the one they've chosen for it under **Customize** on their sheet), so nobody can fiddle the dice.

Everyone sees it in the chat: who used which ability, its targets, how it rolled, and what it does at the tier it reached, with the hero's numbers worked out as on their sheet. Click it to see the whole ability, with that tier picked out. (In the whole ability, players see their own hero's numbers; for other heroes, it shows the ability as written.)

If the ability costs heroic resource, the director's app takes it from the hero (with any changes from the hero's features or their customization of it, as their sheet shows), and the chat says what was spent. If the hero doesn't have enough, nothing is spent, and the chat says that instead (the ability is still used, so the director can decide what happens).

If the ability had targets, the director decides what happens to them; see [Applying ability results](#/help/connected-outcomes).

The director can use abilities in the same way, for any monster or hero with a mini on the map - so they can stand in for a player who isn't there. See [Using a map in play](#/help/run-map).
`},A={id:`connected-turns`,title:`Taking turns`,summary:`Players see when it's their hero's turn, and end it themselves.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-turns-limYnJMB.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

When the director starts a hero's turn in an encounter (from the encounter's turn order, as usual), the player playing that hero sees **It's your turn** on the **Table** screen.

Players can move their minis and use abilities at any time - not just on their turn - so they can use triggered actions, and the director can let them act when it suits. When they've finished, they click **End turn**: the director's app ends the hero's turn, and everyone sees *Keth ended their turn* in the chat.

Who goes next is still up to the director: in the encounter, click the turn button and choose, as usual. To have the players roll to see which side acts first, see [Rolling initiative](#/help/connected-initiative).
`},j={id:`connected-initiative`,title:`Rolling initiative`,summary:`The director asks for initiative, and any player can roll it.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-initiative-DDeBYzI7.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

At the start of an encounter, open its turn screen (the turn button in the encounter). While players are connected, under the choice of **Monsters** or **Heroes** there's **Ask the players to roll**.

That puts an initiative card on [the table](#/help/connected-table). Anyone - any player, or the director - can click **Roll**: the director's app rolls a d10, and the first roll counts. On 6 or more the heroes act first; otherwise the monsters do. The card shows who rolled and what, and the encounter is set to match (the turn screen updates if it's open), ready for the director to choose who starts the first round. The card then leaves the table, and the chat keeps the roll.
`},M={id:`connected`,title:`Connected Players`,topics:[S,C,w,T,E,D,O,k,{id:`connected-outcomes`,title:`Applying ability results`,summary:`The director applies an ability's damage and conditions to its targets.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-outcomes-BbfmqRVJ.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

When a player uses an ability on targets they chose on the map, the director's app works out what it does to each one, and puts it on the director's [table](#/help/connected-table), a line for each part of the ability's effect (players don't see this card; they see the ability in the chat):

* **Damage**, after the target's damage immunity and weakness. (If the hero chooses the damage type, only immunity and weakness to all damage count.)
* **Conditions**, such as grabbed or slowed (save ends). A potency is checked against the target's characteristic: if it's high enough, the target resists, and the line says so. A target that's immune to the condition doesn't get it.
* Anything else the ability says, such as **push 2**, which the director does themselves.

Nothing happens until the director says so. On each line, the director clicks:

* **Apply**, for damage and conditions: the app applies them to the target, in the encounter it's in. Damage comes off temporary stamina first; minions share their squad's stamina and conditions.
* **Done**, for anything else, once they've done it (moved the mini, say).
* **Skip**, to leave that part out.

With more than one line waiting, **Apply all** applies all the damage and conditions at once (the lines the director does themselves still wait for **Done**), and **Skip all** skips everything that's left.

Until it's all dealt with, the card shows how many lines are still to do, and stays on the table. Once everything's applied, done or skipped, it leaves the table, and the director's chat keeps what was done. **Remove** takes it off the table, leaving what's left undone.

This works when you aren't hosting too: when you use an ability on a map yourself, its results go on your table in the same way.

Only plain damage and conditions are worked out. Dice in damage, conditions with conditions of their own (such as *if the target is already slowed*), and anything else are left as lines for the director.
`},j,A,{id:`connected-map`,title:`The shared map`,summary:`What players see, moving minis, and pinging squares.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/connected-map-Cfc1X7hf.png`,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

To show players a map, start it on the Session screen, click **Sharing**, and switch the map on. (You can share an image or PDF instead - see [The second screen](#/help/second-screen).) Players see it as the [second screen](#/help/second-screen) does: everything under the fog of war is hidden, and so are hidden minis and reinforcements that haven't arrived yet. As you change the map, their view changes with it.

**Moving minis**: a player can drag the mini of the hero they're playing, and the minis of anything their hero controls in the encounter - their companion, retainers and summons. These have an outline on their map. Their device asks your app to move one; your app checks it's theirs and moves it, and everyone sees it move. Players can't move anything else.

The squares a mini is dragged over count towards its movement for the turn, and show on a badge on the mini; the count starts again at the start of its turn. If the move shouldn't count - they've been pushed, say - the player holds **Shift** as they let go. Hovering over a mini shows its stamina, conditions, speed and how far it's moved; double-clicking one of their own opens its vitals, resources and abilities.

**Distance and routes**: a player who sets **Measure from the selected mini** under **Tactical Maps** in [Settings](#/help/settings) can click a mini, then hover over any square to see how many squares away it is: in a straight line with **Distance** (diagonals count as one), or with **Route**, along the shortest way the mini could walk there, drawn on the map. **Esc** hides it, until they click a mini again. Everyone else - the director, the other players and the second screen - sees it too, as it changes, in that player's colour and labelled with their hero's name. Routes are shown exactly as the player sees them. Nobody sees a measure from a mini they can't see.

A player's mini has to stay on the map's floor, and can't go through a wall that blocks movement - a closed door, or a window or bars, included - but it can go through one that doesn't, such as a curtain. You can change whether any wall blocks movement in the map builder. You aren't limited: you can put any mini anywhere, through walls or off the map.

A hero's companion joins an encounter with them, under their control. Retainers and summons are under the hero's control once you add them to the hero in the running encounter.

**Pinging**: to point at a square, press and hold it for half a second. A ring pulses on that square for a few seconds, on everyone's map and on the second screen, labelled with who sent it - the hero's name, or the player's - in their colour (the director's are slate grey). A quick click or tap doesn't ping, and players can ping at most once a second.

You can ping your own map too, while it's the map you're sharing (though not while you're adding things to it, or painting fog). Your pings are labelled **Director**.

Regional maps can be pinged the same way, anywhere on the picture rather than on a square. See [Regional maps](#/help/region-maps).
`}]},N={id:`game`,title:`Directors: Game Time`,topics:[{id:`session`,title:`The Session screen`,summary:`Running your game.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/session-DO2Cx5Aj.png`,content:`
The **Session** screen is where a director runs a game. It can hold any number of encounters, montages, negotiations, maps and counters at once; they're listed in a strip along the top, so you can switch between them.

To add something to the session, click **Start** in the header. Choose what kind of thing to start, then pick one of yours, or one of the examples. (You can also click **Start** on an element in the Library.)

When you're done with something, select it and click **Finish**. Finishing an encounter lets you hand out rewards; see [Running an encounter](#/help/run-encounter).

The session is saved as you go, so you can close the app and pick up where you left off.

To show your players what's going on, use the **Open Second Screen** button, then choose what they see with **Sharing**. See [The second screen](#/help/second-screen).
`},{id:`run-encounter`,title:`Running an encounter`,summary:`Initiative, turns, stamina, conditions and malice.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-encounter-Dh8tjhDa.png`,content:`
When you start an encounter, the heroes in your party are added to it automatically, along with the monsters and terrain from the encounter. If your party isn't the size or level the encounter was built for, a notice tells you how that changes the difficulty, and offers to **rescale** the encounter to keep it as intended.

**Turns and rounds**: the big button at the top leads you through the encounter. First you set who has **initiative**; then you go back and forth, starting and ending turns for heroes and monster groups. The **Round** counter goes up as each round begins, and your **Malice** goes up automatically with it. So do the heroes' resources: when the first round begins, each hero's heroic resource is set to their victories, and as each round begins, the gains they can claim once a round are freed up again. Combatants are listed under **Acting Now**, **Ready To Act** and so on, so you can see who's still to go.

**Combatants**: each group of monsters, and each hero, has a row showing stamina, characteristics and key statistics. Click a combatant to see its full stat block, and to change its stamina and conditions, or mark it as defeated. Minions are grouped into squads, with shared stamina, and you can give a squad a captain. Use **Add hero(es)** and **Add a monster** to bring in anyone else.

**Reinforcements**: groups that arrive later in the fight wait in their own section, and join at the start of the round you set.

The **Terrain** tab lists the encounter's terrain objects. **Minis** lists the miniatures you need. **Show Sidebar** opens a sidebar with your **Malice** options, **Reminders** - a cheat sheet of triggered actions and other things you might otherwise forget - and **Notes**.

Everything you do can be undone and redone, with the buttons at the top right or with Ctrl+Z and Ctrl+Shift+Z.

**Objective**: if the encounter has one of the built-in objectives, a bar under the round counter shows what the heroes have to do and how it's going - "Designated foes: 1 of 2 standing", "Round 2 of 3", "Foes left: 5 of 12". The encounter counts as won or lost by the objective's rules, so a Defeat a Specific Foe encounter is won when the designated foes are down, whoever else is still standing. For the parts the app can't see - getting the thing off the map, the ward reaching safety - click **Mark achieved**; **Mark failed** ends any objective in failure. Hover over the ⓘ next to the objective's name for its success and failure conditions. Hold Them Off and Complete the Action have a counter for the creatures that got through, or the heroes' failures. In a Hold Them Off encounter the bar also works out the reinforcements due at the end of each round - the EV of the enemies killed plus one hero's worth, with anything unspent carried over - and offers to add a group of them, made from the kinds of enemy already in the fight, to join next round.

**Finishing**: when one side has won, the turn button is replaced by a message saying so, with a button to finish the encounter (**Finish and award victories** if the heroes won); you can also click **Finish** at the top at any time. The **Encounter Rewards** panel shows how many victories the encounter was worth by its objective and difficulty, with a tick box for any bonus condition that would make it worth 2 (such as the ward arriving in fewer than 3 rounds), and lets you award victories, wealth and renown to the heroes, and hero tokens to the party (they're added to the party's tokens on the table), before it closes.

You can choose whether defeated combatants are shown, and how encounters begin, under **Encounter Runner** in [Settings](#/help/settings).
`},{id:`run-turns`,title:`Initiative, turns and rounds`,summary:`Stepping through an encounter, side by side.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-turns-OiWulYd5.png`,content:`
The big button at the top of a running encounter always tells you what to do next, and clicking it opens a panel to do it.

1. **Initiative** - when the encounter begins, choose **which side will act first each round**: the **Heroes** or the **Monsters**. If you'd like the app to decide, click **Initiative: Roll 1d10**.
2. **Start a turn** - choose who acts next. (After you set initiative, the panel goes straight on to this step.) On the heroes' side, pick a hero (or an ally); on the monsters' side, pick a monster group. In **DRAW STEEL** the sides take turns, so the app offers you whichever side is due.
3. **End the turn** - when they've finished, click the button again. The panel lists any **conditions** on the creatures that have just acted, so you can remove the ones that end at the end of the turn - and roll a **save** for any that are "save ends".
4. **Next Round** - once everyone has acted, click **Next Round**, then choose who starts the new round. Everyone is ready to act again, reinforcements due this round arrive, you gain **malice**, and the heroes can claim their once-a-round heroic resource and surge gains again. (When the first round starts, each hero's heroic resource is also set to their victories, and every gain is freed up.) If you want to move on before everyone has acted, click **End Round** (*Skip the remaining turns this round*) instead.

The **Round** counter in the header shows which round you're in. Changing it yourself works the same way: moving on a round frees up the heroes' once-a-round gains, and going from the start of the encounter to round 1 sets their heroic resource to their victories. Moving on a round also frees up everyone's triggered action. When a hero or monster uses a triggered action through the app - a player using one of their hero's abilities, or you using one from the map - a **Reaction used** tag shows on their row until the next round starts. Free triggered actions don't count. If someone whose reaction is already used goes to use another triggered action, they're warned, but can still use it. For one taken at the table, open the **...** menu on their row and switch on **Reaction used** yourself. (Minions each have their own, on their own rows.) Going back a round only changes the number. Under **Combatants**, everyone is sorted into **Acting Now**, **Ready To Act**, **Finished** and **Defeated**, so you can see at a glance who's still to go.

You don't have to use the turn button at all - if you'd rather track turns yourself, you can set each hero's or group's state (**Ready To Act**, **Acting Now** or **Finished**) from the **...** menu on their row.
`},{id:`run-combatant`,title:`Monsters in combat`,summary:`Stamina, conditions and stat blocks for each monster.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-combatant--qjlnT1b.png`,content:`
Each monster in a running encounter has its own row under **Combatants**, showing its stamina, its conditions, and its key statistics. Click the monster to open its panel, which has three tabs:

* **Vitals** - enter an amount, then click **Take Damage**, **Regain Stamina** or **Add Temp Stamina**; the monster's **conditions** are here too. Its state can be set to **Active** or **Defeated**, and it can be **Hidden** - useful for a monster the heroes haven't spotted yet. You can also rename it ("Goblin with the eyepatch").
* **Stat Block** - the monster's full stat block, so you can see its abilities while it acts. Click an ability to see it, and roll its power roll there. If the monster has a mini on a map in the session, the ability also has **Use on the map**: you're taken to the map to choose its targets, as a player would - see [Using a map in play](#/help/run-map).
* **Malice** - the malice features available to the monster; see [Malice](#/help/run-malice).

The monster's damage **immunities** and **weaknesses** are shown beside its stamina, so you remember to apply them.

Defeated monsters drop to the bottom of the list. If you'd rather not see them at all, switch off **Show defeated combatants** under **Encounter Runner** in [Settings](#/help/settings).

Heroes have their own rows, too. Click a hero to open their panel, which has three tabs:

* **Vitals** - their stamina, temporary stamina, recoveries and conditions, and whether they're hidden or defeated.
* **Resources** - their heroic resource (with the gains they can claim) and surges. (Hero tokens are the party's; they're on the table in the session's sidebar.) Their heroic resource is set when the encounter's first round starts, and their once-a-round gains are freed up each round, so you don't need to do these yourself.
* **Abilities** - their abilities, grouped by type (Main Actions, Maneuvers, Triggered Actions and so on). Click one to see it; if the hero has a mini on a map in the session, it also has **Use on the map**, so you can play a hero whose player isn't there.
`},{id:`run-minions`,title:`Minion squads`,summary:`Shared stamina, and captains.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-minions-B6U3m0xp.png`,content:`
Minions fight in **squads**. In a running encounter, each squad has a single panel - click the squad's **Minions** row to open it:

* **Stamina** - the squad shares one stamina pool: the total of all its minions' stamina. When the squad takes damage, enter it here. As the pool goes down, the app works out how many minions should still be standing - one falls for each full minion's worth of stamina lost - so you know how many to take off the table.
* **Conditions** - conditions that apply to the whole squad.
* **Captain** - choose a monster to lead the squad (the button reads **No captain** until you do). The squad gains the benefit given in the minions' **With Captain** entry. A captain who is defeated or removed stops being captain.

Individual minions have their own rows too: click the arrow beside the squad to show them, and mark each as defeated from its **...** menu as it falls. If the whole squad is defeated, every minion in it is marked as defeated too.
`},{id:`run-malice`,title:`Malice`,summary:`The director's resource, tracked for you.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-malice-arCzw5-j.png`,content:`
**Malice** is the director's heroic resource. The app tracks it in the header of a running encounter.

At the start of each round, you gain malice equal to the number of heroes who are still in the fight, plus the number of the round. At the start of the encounter you also gain malice equal to the heroes' average number of victories. You can change the total yourself with the **-** and **+** buttons at any time - to pay for a malice feature, for instance.

Malice is spent at the start of a monster group's turn. While a group is acting, the sidebar (**Show Sidebar**) gains two extra tabs:

* **Active Monsters** - the stat blocks of the monsters that are taking their turn.
* **Malice** - the malice features those monsters can use: the **basic** features every monster has, and their own group's features. Each shows its cost; click **Use** to spend the malice.

Each monster's own panel also has a **Malice** tab; see [Monsters in combat](#/help/run-combatant).

You can hide malice features you don't intend to use, so the list stays short; choose which in the [encounter builder](#/help/encounter-builder), on the **Malice** tab.
`},{id:`run-terrain`,title:`Terrain in an encounter`,summary:`Tracking traps, hazards and fieldworks.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-terrain-IODedD9C.png`,content:`
The **Terrain** tab of a running encounter lists every terrain object in it. Click one to open it:

* **Damage** - like a monster, a terrain object can take damage, and is destroyed when its stamina runs out.
* **Squares** - for terrain whose stamina is counted per square (a wall, say), how many squares of it there are.
* **Customization** - the upgrades the terrain has, so you know which apply.

You can also **duplicate** a terrain object - another pillar - or remove it.

Terrain that has a **trigger** is also listed on the **Reminders** tab of the sidebar, so you don't forget that the pressure plate goes off when someone steps on it. See [The encounter sidebar](#/help/run-sidebar).
`},{id:`run-sidebar`,title:`The encounter sidebar`,summary:`Malice, reminders and notes while you run a fight.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-sidebar-iosJKxoq.png`,content:`
A running encounter has a sidebar of extra information beside the combatants; on a narrower screen, click **Show Sidebar** to open it. It has these tabs:

* **Active Monsters** and **Malice** - while a monster group is taking its turn, its stat blocks and what you can spend malice on; see [Malice](#/help/run-malice).
* **Reminders** - the encounter's difficulty for your party, then every triggered action that the monsters in the fight can use, and every terrain trigger. Triggered actions are the easiest thing to forget in the heat of combat; glance at this list whenever a hero does something.
* **Notes** - the encounter's description and notes, written when you built it, and any notes you add during play with **Add a Note**.

On a phone, the sidebar opens over the encounter; tap outside it to go back. On a wide screen it's shown to begin with; use **Hide Sidebar** and **Show Sidebar** to switch it.
`},{id:`run-minis`,title:`Minis checklist`,summary:`Which miniatures you need for an encounter.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-minis-nF9fMMyY.png`,content:`
If you play with miniatures, getting them all out before the session saves a lot of time. Click **Minis** on an encounter (in the Library, or while you're running it) to see a **Mini Checklist**: every creature in the encounter, how many of them there are, their **size**, and the **weapons** they use - useful if you're choosing which mini stands in for which monster.

If you're playing on a tactical map in the app, you don't need physical minis; see [Using a map in play](#/help/run-map).
`},{id:`run-montage`,title:`Running a montage`,summary:`Tracking successes and failures.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-montage-BT_HP72B.png`,content:`
When you run a montage, you see its difficulty, the heroes' **successes** and **failures** against its limits, and the current **outcome**: in progress, total success, partial success, or total failure.

Each challenge is listed with the characteristics, skills and abilities that can be used for it. As the heroes make their tests, click the tick or the cross beside the challenge they attempted to record a success or a failure; the reset button clears it. You can bring in each section's **twists** at any time.

Like encounters, everything can be undone and redone.
`},{id:`run-negotiation`,title:`Running a negotiation`,summary:`Tracking interest and patience.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-negotiation-DBMKyw-y.png`,content:`
When you run a negotiation, you track the NPC's **interest** and **patience** as the heroes make their arguments.

The NPC's **motivations** and **pitfalls** are listed, so you can see at a glance which arguments will work. When the heroes make an argument, record whether it appealed to a motivation, triggered a pitfall, or did neither, and whether they were caught in a lie; the app adjusts interest and patience for you.

The current outcome - what the NPC will offer at their current level of interest - is always shown.
`},{id:`counters`,title:`Counters`,summary:`Tracking time, alert levels, or anything else.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/counters-52q6k007.png`,content:`
A **counter** is a simple number you can count up or down. Use one to track time until the ritual completes, how alert the guards are, how many reinforcements are on the way - anything that needs tracking.

To create a counter, click **Start** on the Session screen, choose **Counter**, set its starting value, and click **Create counter**. Then use the **-** and **+** buttons to change its value as the session goes on.

Counters are for you: they aren't shown to your players.
`},{id:`run-map`,title:`Using a map in play`,summary:`Tokens, fog of war, and showing the map to your players.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/run-map-BMBn3SWx.png`,content:`
When you **Start** a tactical map, it's added to the Session screen alongside your encounters, with two extra modes in its toolbar.

**Minis**: put tokens on the map. The panel lists the heroes and monsters from the encounters in your session that aren't on the map yet, ringed in their group's colour - including the companions, retainers and summons the heroes control. Click a token, then click the map to place it - or click **Scatter** to drop them all on the map at once. Then switch to **Select** to drag them where you want them. Monsters that are still waiting as reinforcements are shown faded, and your players can't see them until they arrive.

**Fog**: hide the parts of the map the heroes haven't seen. Click **Fill Fog** to cover the whole map, then click and drag across an area to reveal it as the heroes explore; drag across a clear area to cover it again. **Clear Fog** removes it all. You can always see through the fog; your players can't.

The usual editing modes - **Map**, **Tiles**, **Walls**, **Overlays** and **Lights** - are still there, so you can change the map on the fly: smash a wall or a floor with **Destroy**, open a door, flood a room, or put out the lights. See [Tactical maps](#/help/maps).

**Minis in play**: hover over a mini to see the creature's stamina, conditions, speed and how far it's moved. Small badges on its corners show the squares it's moved this turn (top left), its conditions (top right) and its height above the floor (bottom right). Select a mini, and its toolbar has buttons to move it a square at a time, and to change its **Height** and the squares it has **Moved**.

**Movement**: as you drag a mini, the squares it passes over are drawn, and counted towards its movement for the turn - the count starts again at the start of its turn. Hold **Shift** as you let go (or as you click a move button) for a move that doesn't count, such as a push.

**Distance and routes**: under **Tactical Maps** in [Settings](#/help/settings), set **Measure from the selected mini** to **Distance** or **Route**. Then select a mini, and hover over any square.

* **Distance** shows how far away the square is, in squares, in a straight line from the mini's nearest square. A diagonal counts as one square, and so does each square of the mini's height above the floor. It doesn't go round walls or other obstacles.
* **Route** draws the shortest way the mini could walk there, and says how long it is. It goes round walls that block movement, and stays on the floor, just as a player's mini has to. If the mini can't get there at all, the square says **No route**.

Press **Esc** to hide it, until you click a mini again.

On the map you're sharing, while you're hosting players or have a second screen open, what you measure is shown to everyone too, in your colour and labelled **Director**; and you see what players measure, in theirs. Nobody sees a measure from a mini they can't see.

**Using abilities**: double-click a mini (or select it and click its ⓘ button) to open its panel. For a monster, click an ability on its **Stat Block**; for a hero, on their **Abilities** tab. Then click **Use on the map**. A bar appears under the map: click minis to choose the targets, choose any edges or banes, and click **Use and roll**. What it does to its targets goes on the **Table**, in a sidebar beside the session, where you apply its damage and conditions to them; if you're hosting connected players, the chat shows the ability too. See [Applying ability results](#/help/connected-outcomes).

To show the map to your players, use the [second screen](#/help/second-screen). Each screen sizes the map to fit the space it has.
`},{id:`second-screen`,title:`The second screen`,summary:`Showing your players what's going on.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/second-screen-CMA81zKs.png`,content:`
The **second screen** is a separate window that shows your players only what you want them to see. It's ideal for a monitor or TV at the table, or for sharing over Discord or another video call.

On the Session screen, click **Open Second Screen**; it opens in a new window. Then click **Sharing** and choose which tactical map or [regional map](#/help/region-maps) to share. (The **Sharing** button appears once a second screen is open. Until you share something, a warning above what's in progress says that nothing is being shared.) Encounters, montages, negotiations and counters stay on your screen.

You can share a file instead - an image (a handout, say, or a picture of a scene) or a short PDF, of up to 5 MB. In **Sharing**, click **Load an image or PDF** and choose a file; it's shown straight away, and you can switch between the files you've loaded, or back to a map. Only one map or file is shown at a time. Files aren't saved with your session: they're gone when you close or reload the app, so load them again when you need them.

**When nothing is shared**, the second screen shows your party: the active heroes in your party's folder. To choose the folder, open **Sharing** and pick it under **When Nothing Is Shared**; this is the same setting as **Start encounters with** under **Encounter Runner** in [Settings](#/help/settings), so it also decides who your encounters start with. With no folder chosen, it shows every active hero. To leave someone out (a hero who's sitting this session out, say), hide them with the eye icon on the Heroes screen. While you're [hosting a campaign](#/help/connected-hosting), the party is the heroes your players are playing instead.

To share it with players who aren't in the room, don't send them the link - it only works on your device. Share the window itself, on another monitor or using screen sharing in Discord or your video call.

What your players see is the map, with everything under the fog of war hidden. Clear the fog as the heroes explore.

The second screen updates as you make changes, and you can switch to another map at any time.
`}]},P={id:`getting-started`,title:`Getting Started`,topics:[{id:`welcome`,title:`Welcome to Forge Steel`,summary:`What the app is for, and where to begin.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/welcome-BQ-qFeyB.png`,content:`
**FORGE STEEL** is a companion app for **DRAW STEEL**. It's useful whichever side of the table you're on:

* **Players** build heroes step by step, then use them at the table - tracking stamina, resources and conditions, rolling dice, and managing equipment and projects.
* **Directors** prepare encounters, montages, negotiations, tactical and regional maps, and whole adventures, and then run them during the session.
* **Content creators** browse every official element of the game, and build their own homebrew - from a single item to an entire class.

Where to start depends on your role:

* **Players**: go to **Heroes** in the footer and create a hero; see [Creating a hero](#/help/hero-create). If you'd rather start playing straight away, pick a premade hero instead.
* **Directors**: go to the **Library** and build an encounter; see [Building an encounter](#/help/encounter-builder). When it's time to play, start it on the **Session** screen; see [The Session screen](#/help/session).
* **Content creators**: browse the official content in the **Library**, then make your own; see [Creating homebrew](#/help/homebrew-create).

Once you've used the app for a while, the top of the welcome screen shows what you've looked at **recently** - the last ten heroes and Library elements you opened on this device. Click one to go straight back to it.

The **...** button at the top right of the welcome screen links to every part of the app, including a couple of things you won't find anywhere else: the [Backup](#/help/backup) page and the [Clocktower](#/help/clocktower) script.
`},{id:`getting-around`,title:`Getting around`,summary:`The navigation bar, the header, and the buttons at the bottom right.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/getting-around-RGMi3yU_.png`,content:`
The app is split into three main sections, and you can switch between them with the navigation bar at the bottom left of every screen:

* **Heroes** - your player characters. See [Your heroes](#/help/hero-list).
* **Library** - all the game content, official and homebrew. See [Browsing the Library](#/help/library).
* **Session** - the director's screen for running a game. See [The Session screen](#/help/session).

The shield at the far left takes you back to the welcome screen, and **Help**, at the end of the bar, opens this guide on the topic for the screen you were looking at.

At the bottom right of every screen are:

* **Roll** - roll some dice, whatever you're doing; see [Rolling dice](#/help/hero-rolls). It's only there when 3D dice are switched on in [Settings](#/help/settings).
* **Reference** - rules, conditions, skills, languages and standard abilities. See [Rules reference](#/help/reference).
* **Settings** - app-wide preferences. See [Settings](#/help/settings).
* **About** - version information, and where to report bugs. See [About and feedback](#/help/about).
* **Patreon** - opens the app's Patreon page, if you'd like to support development.

On a phone, all of these except **Roll** are under a **...** button.

The header at the top of each screen holds the buttons for whatever you're looking at - editing, exporting, deleting and so on. On a phone, these buttons show their icons only; hover over or long-press one to see what it does.
`},{id:`your-data`,title:`Where your data lives`,summary:`Your heroes and homebrew are saved in this browser.`,image:null,content:`
Everything you create - heroes, homebrew sourcebooks, the current session and your settings - is saved automatically in your browser's local storage. There's no account to create, and nothing is sent anywhere, unless you choose to keep your data in Dropbox or the cloud.

That has a couple of consequences worth knowing about:

* Your data is tied to **this browser on this device**. If you open the app on your phone, you won't see the heroes you made on your laptop.
* If you clear your browser's site data, your heroes and homebrew go with it.

To keep your work safe, or to move it to another device, you can:

* Export a hero or a sourcebook as a data file, and import it elsewhere. See [Exporting and sharing a hero](#/help/hero-export) and [Sourcebooks](#/help/sourcebooks).
* Download everything at once from the [Backup](#/help/backup) page.
* Keep your data in your own Dropbox. See [Storing your data in Dropbox](#/help/dropbox).
* If you're a Patreon supporter, keep your data in the cloud. See [Cloud storage](#/help/cloud).

You can also install the app on your device from your browser's menu ("Install app" or "Add to Home Screen"). It then opens in its own window and works offline.
`},{id:`install-app`,title:`Installing the app`,summary:`Using Forge Steel like an app, and offline.`,image:null,content:`
Forge Steel runs in your web browser, but you can also **install** it, so it behaves like an ordinary app:

* It gets an icon on your home screen, desktop or dock.
* It opens in its own window, without the browser's address bar and tabs - giving you more room on a phone.
* It works **offline**, once it's been installed. That's handy if the signal at your game venue is patchy.

How to install it depends on your browser:

* **Chrome** or **Edge** on a computer - click the install icon at the right of the address bar, or choose **Install** from the browser's menu.
* **Chrome** on Android - open the menu and choose **Add to Home screen** or **Install app**.
* **Safari** on an iPhone or iPad - tap the **Share** button, then **Add to Home Screen**.
* **Safari** on a Mac - choose **File**, then **Add to Dock**.

The installed app keeps itself up to date: when a new version is available, it's downloaded in the background and used the next time you open the app.

An installed app uses the same storage as the website, in the same browser. On some devices, though (iPhones in particular), the installed app has its own storage - so heroes you made in Safari won't appear in the installed app. Use export and import, or the [Backup](#/help/backup) page, to move them across. See [Where your data lives](#/help/your-data).
`},{id:`shortcuts`,title:`Shortcuts and tips`,summary:`Undo, redo, search and other time-savers.`,image:null,content:`
**Undo and redo**: the encounter builder, the tactical map builder, and everything you run in a session (encounters, montages, negotiations and counters) keep a history of your changes. Use the undo and redo buttons, or the keyboard:

* **Ctrl+Z** (or **Cmd+Z** on a Mac) to undo.
* **Ctrl+Shift+Z** or **Ctrl+Y** (or **Cmd+Shift+Z**) to redo.

The keyboard shortcuts don't apply while you're typing in a text box, or while a dialog is open.

**Search**: most lists have a search box in the header, which matches any part of a name. In this guide, the search matches the text of every topic; type several words to find topics that contain all of them.

**Random choices**: the lightning button beside a name box suggests a random name; **Random** in the hero builder makes a choice for you.

**Hover for help**: icons with a small **i** explain what a setting does. Hover over (or on a touch screen, tap) a button with only an icon to see what it does.

**Quick links**: the welcome screen lists the heroes and Library elements you looked at most recently, so you can get straight back to them. See [Welcome to Forge Steel](#/help/welcome).

**Help for this screen**: the **Help** button in the navigation bar opens this guide at the topic for the screen you were on.
`},{id:`glossary`,title:`Words used in the app`,summary:`Sourcebooks, elements, extensions, sessions and other terms.`,image:null,content:`
Most of the words in Forge Steel come from **DRAW STEEL** itself. A few are the app's own:

* **Element** - any single thing in the Library: an ancestry, a class, an item, a monster group, an encounter, and so on.
* **Sourcebook** - a collection of elements. The official rules are in sourcebooks, and so is your homebrew. See [Sourcebooks](#/help/sourcebooks).
* **Homebrew** - elements you've made (or imported) yourself. They live in your own sourcebooks, and only you can change them. See [Creating homebrew](#/help/homebrew-create).
* **Extension** - a piece of homebrew that adds to an existing element, rather than replacing it. See [Extensions](#/help/extensions).
* **Share code** - a short code that holds a single element, for passing it to someone else. See [Exporting and share codes](#/help/share-codes).
* **Folder** - a group of heroes, usually one per campaign. See [Your heroes](#/help/hero-list).
* **Party** - a group of heroes playing together, usually the active heroes in one folder. See [Party overview](#/help/party).
* **Session** - the encounters, montages, negotiations, maps and counters a director is currently running. See [The Session screen](#/help/session).
* **Second screen** - a separate window showing players what the director chooses to share. See [The second screen](#/help/second-screen).
* **Interactive view** and **Classic view** - the two ways of looking at a hero: on screen, or as a printable character sheet. See [The hero sheet](#/help/hero-sheet) and [Classic view and printing](#/help/hero-classic).
* **EV** - encounter value: how much a monster or terrain object contributes to an encounter's difficulty. See [Encounter difficulty and EV](#/help/encounter-difficulty).
* **Feature flag** - a code that switches on an experimental or supporter-only feature. See [Settings](#/help/settings).
`}]},F={id:`heroes`,title:`Playing a Hero`,topics:[{id:`hero-sheet`,title:`The hero sheet`,summary:`Playing your hero on screen.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-sheet-XcEIVV93.png`,content:`
Click a hero on the Heroes screen to open their hero sheet. This is the **Interactive View**, designed for using at the table on a laptop, tablet or phone.

The sheet has three parts.

**Who your hero is** - their name, **characteristics**, **resources** (surges, victories, XP, renown and wealth) and **statistics** (size, speed, disengage, stability and save), followed by their details: ancestry, culture, career, class, kit, skills, languages and so on. Click a characteristic to make a test with it; see [Rolling dice](#/help/hero-rolls). Click the resources to manage them, or any of the details to see it in full. A skill with an edge or a bane has a marker beside it.

**What your hero can do** - in the middle, on tabs:

* **Abilities** - your abilities, as cards (or as a list, on a phone). See [Using abilities](#/help/hero-abilities).
* **Features** - every feature your hero has. See [Your hero's features](#/help/hero-features).
* **Retinue** - if your hero has companions, retainers or summons. See [Retinue](#/help/hero-retinue).

Beside the tabs is a row of buttons for playing your hero: **Resources**, **Vitals**, **Inventory**, **Projects**, **Titles**, **Notes**, **Respite**, **Customize** and **Options**. If there isn't room for them all, the rest are under a **...** at the end. Each has its own topic in this guide.

**What's happening to your hero** - their **stamina**, **recoveries**, **heroic resource** and **surges** (with the ways you can gain them), then their conditions, a reminder of your triggered actions, and your roll modifiers. You can change your stamina, resources and conditions right here, without opening anything:

* **Stamina** - enter an amount (or use **-** and **+**) and click **Damage**, **Heal** or **Temp**. Pressing Enter takes the amount as damage.
* **Recoveries** - click **Spend a Recovery**.
* **Heroic resource and surges** - use the **-** and **+** beside each, or click one of the ways to gain it to claim it. If the gain is a die roll, it's rolled for you. **New Round** makes your once-per-round gains available again.
* **Conditions** - click **Add** to add one, the **x** to remove it, or its rules to read them in full.

See [Stamina and conditions](#/help/hero-vitals) and [Heroic resources, XP and wealth](#/help/hero-resources) for more.

Where these go depends on how much room there is:

* On a very wide screen, who your hero is runs down the left, and what's happening to them runs down the right.
* On most laptops, who your hero is moves to a header across the top, which leaves more room for your abilities. Their details become a row of chips beside their name; **All details** lists them in full.
* On a tablet held upright, or a phone, what's happening to your hero becomes a bar along the bottom. Tap it to open the rest; see [Playing on a phone or tablet](#/help/hero-mobile).

As you scroll the right-hand side, your stamina, recoveries, heroic resource and surges each move to a one-line summary at the top as they scroll out of sight.

The buttons in the header let you edit, copy, export or delete the hero, and switch to the [Classic View](#/help/hero-classic).
`},{id:`hero-features`,title:`Your hero's features`,summary:`The Features tab: everything your hero can do, and where it comes from.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-features-Dnc2Pdpj.png`,content:`
The **Features** tab of the hero sheet lists everything your hero has from their ancestry, culture, career, class, subclass, kit, complication, titles and items - the rules text you'd otherwise have to look up.

Features that the app applies for you (bonuses to stamina, extra skills and so on) are still listed, so you can see where your numbers come from.

Each feature is labelled with the part of your hero it came from, and you can search the list, or change how it's grouped, with the controls above it.

Your ancestry, culture, career, class, kit and so on are listed with your hero's details, under their name. Click any of them to see it in full.
`},{id:`hero-abilities`,title:`Using abilities`,summary:`Ability cards, power rolls, and customizing an ability.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-abilities-txb63hvu.png`,content:`
Your hero's abilities are on the **Abilities** tab of the hero sheet. Each is shown as a card, with its keywords, distance, target, cost and power roll.

On a phone there isn't room for cards, so your abilities are a list instead: each row has the ability's name, its action, distance and target, and its cost, with a bar in the colour of its action. Tap a row to open the ability.

If a condition you have affects an ability, the condition is named at the top of its card or row. Hover over the name (or tap it) to see what it does to that ability.

Above the cards is a row of filters. **Usable Now** shows what you can use at the moment; the others show one type of ability each - **Main**, **Maneuver**, **Triggered** and so on - then your **Free Strikes**, and the **Standard** abilities every hero has. Where there isn't room for the row, it becomes a drop-down list.

The numbers are worked out for you. Where an ability says "2 + M damage", the card shows the actual damage for your hero, with your characteristic and your kit's damage bonus already added.

Click an ability to open it. There are two tabs:

* **Ability Card** - the full ability, and a **Power Roll** panel. Your characteristic is already included; choose an edge or bane, and roll. Before you roll, the panel shows your chances of getting each tier. You can also pay for the ability here; see below.
* **Customize** - change how this ability appears for your hero. Rename it, change its description (perhaps to describe what your hero's version looks like), and add **notes**. Under **Modifiers**, you can adjust its cost, damage or distance - if a feature or item changes it in a way the app doesn't know about. Where an ability can use more than one characteristic, choose which one your hero uses.

**Paying for an ability**: if an ability costs your heroic resource, or has an effect you can pay extra for, the card shows how much you have, with a **Pay** button beside each cost. Click it to spend the resource. Paid by mistake? Click **Paid** (or the undo arrow, for a cost you can pay more than once) to take it back.

**Spending surges**: if you have surges, an ability with a power roll shows what you can spend them on: extra damage (up to three surges), or two surges to raise a potency by 1. The damage and potency in the power roll change to match. Each applies to one target.

Customizing only affects this hero. To change an ability for everyone, make a homebrew version; see [Writing abilities](#/help/homebrew-ability).

To change how wide ability cards are, use **Ability card width** under **Heroes - Interactive View** in [Settings](#/help/settings).
`},{id:`hero-rolls`,title:`Rolling dice`,summary:`Tests and power rolls, made for you.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-rolls-DGZ97EEq.png`,content:`
If you're playing online, or you've forgotten your dice, Forge Steel can roll for you.

**Tests**: click one of your characteristics on the hero sheet. Your characteristic is added for you; add any other modifier, choose whether you have an edge or a bane (or a double edge or double bane), and click **Roll 2d10**. The chart button beside the edges and banes shows your chances of rolling each tier.

The panel also warns you about any conditions that affect the roll, and lists any of your hero's modifiers that might apply, so you don't forget them. Expand **Rules** for a reminder of what each tier means at each difficulty.

**Saving throws**: switch to the **Saving Throw** tab to roll a save.

**Power rolls**: open an ability and roll its power roll from there. The ability shows your chances of each tier before you roll.

**3D dice**: if you'd like to see the dice tumble, choose what they're made of from the **Dice** list under **Appearance** in [Settings](#/help/settings) - gem, glass, glitter, iridescent, liquid core, marble, metal, pearl, plastic, stone or velvet. Then you can choose:

* **Dice colour** - one colour, whatever they're made of. If you've joined a director's session, your dice are the colour you have at the table instead.
* **Speckle colour**, **Vein colour** or **Flake colour** - for the markings in stone, marble and glitter. Click **Automatic** to go back to shades of the dice colour.
* **Dice sounds** - whether you hear them land.

To reroll one die of a power roll, click it, or click its number in the result.

**Rolling without a reason**: when 3D dice are on, there's a **Roll** button at the bottom right of every screen. Hover over it (or tap it) and choose **2d10**, **1d10**, **1d3** or **1d6**. The dice settings are there too.
`},{id:`hero-resources`,title:`Heroic resources, XP and wealth`,summary:`The Resources panel.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-resources-Dh7-2suZ.png`,content:`
Your heroic resource and surges can be changed on the hero sheet itself; see [The hero sheet](#/help/hero-sheet). For everything else your hero gains and spends over the course of play, click **Resources** in the hero sheet's toolbar (or click your resources beside your hero's name):

* **Your heroic resource** (focus, wrath, insight, and so on). Each way your class gains it is listed, along with how often you can claim it - per turn, per round, per encounter. Click one to gain the resource; it dims once it's used, until it refreshes. If the gain is a die roll, you can roll it here with the dice tray, or enter what you rolled at the table.
* **Surges**, and what **hero tokens** can be spent on. Hero tokens belong to the party: in a session they're on the table, where any hero can spend them.
* **Victories** and **XP**. When you have enough XP to level up, a **Level Up** button appears; see [Leveling up](#/help/hero-level-up).
* **Wealth** and **renown**, and the followers - artisans, sages and retainers - that renown lets you take on.

Under the list of ways to gain your heroic resource are buttons to **Start Encounter**, start a **New Round**, and **End Encounter**. These do the bookkeeping for you:

* **Start Encounter** sets your heroic resource to your starting value (equal to your victories).
* **New Round** makes every once-per-round way of gaining resources available again.
* **End Encounter** clears your heroic resource and surges, and adds a victory.
`},{id:`hero-vitals`,title:`Stamina and conditions`,summary:`Taking damage, healing, and conditions.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-vitals-Brfs-PR4.png`,content:`
Your stamina, recoveries and conditions can be changed on the hero sheet itself; see [The hero sheet](#/help/hero-sheet). **Vitals** in the hero sheet's toolbar has the same controls in a panel of their own, with a little more room:

* **Stamina** - enter an amount and click **Take Damage** or **Regain Stamina**. You can also **Add Temp Stamina**. Your stamina is shown as a bar, which changes colour as you become winded and then dying.
* **Recoveries** - click **Spend a Recovery** to regain stamina equal to your recovery value.
* **Conditions** - add conditions such as bleeding, dazed or grabbed, and say when each one ends (at the end of your turn, with a save, or not until you remove it). Remove a condition when it ends.

Stamina, recoveries and conditions are reset when you [take a respite](#/help/hero-respite).

If your director is running the encounter in Forge Steel, they can see and change these values from the [encounter runner](#/help/run-encounter) too, and mark your hero as hidden or defeated.
`},{id:`hero-level-up`,title:`Leveling up`,summary:`Gaining a level, and the choices that come with it.`,image:null,content:`
Once your hero has enough XP for their next level, a **Level Up** button appears in the [Resources](#/help/hero-resources) panel.

Clicking it shows everything your hero gains at the new level. Features you get automatically are listed under **Other Features**; anything you need to decide - a new ability, a perk, a subclass feature - is under **Choices**. Make your choices and click **Accept Changes**.

You don't have to use the button: you can also change your hero's level from the **Class** page of the [hero builder](#/help/hero-builder).

By default a hero needs 16 XP per level. If your table uses a different value, change **XP per level** in [Settings](#/help/settings).
`},{id:`hero-inventory`,title:`Inventory and items`,summary:`Equipment, treasure, and imbued items.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-inventory-B_kxA10B.png`,content:`
Click **Inventory** in the hero sheet's toolbar to manage your hero's equipment.

* Click **+** to add an item from any of your hero's sourcebooks - consumables, trinkets, leveled treasures, artifacts and so on.
* Use the arrows to reorder items, and the delete button to remove them.
* Leveled items show which level they're at. You can only use three leveled items at a time, and the app reminds you if you have more.

Below the list is space for notes about your hero's equipment - coins, mundane gear, anything you want to keep track of that isn't an item in the game.

**Imbued items**: if your hero has crafted an imbued weapon, armor or implement, this is where to set it up. Pick the imbuements you've added, and their effects are applied to your hero.

**Share codes**: if your director or another player sends you an item as a share code, click the import button and paste it in. See [Exporting and share codes](#/help/share-codes).
`},{id:`hero-projects`,title:`Downtime projects`,summary:`Crafting, research, and other projects.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-projects-D9tFFK60.png`,content:`
Click **Projects** in the hero sheet's toolbar to keep track of your hero's downtime projects - crafting an item, discovering lore, learning a language and so on.

Add a project from the list, or make up your own. For each project, tick off its prerequisites and project source; you can then choose a follower to work on it, and record your **Progress** towards its goal. When a crafting project is complete, **Finish** adds the item to your inventory. The eye button shows or hides your hero's bank of **Project Points**.

Any modifiers your hero has for project rolls are listed under **Project Roll Modifiers**.
`},{id:`hero-titles`,title:`Titles`,summary:`Earning and tracking titles.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-titles-Bw9bBH36.png`,content:`
Click **Titles** in the hero sheet's toolbar to see the titles your hero has earned, and add new ones.

When you add a title, you'll be asked which of its benefits you've chosen. Use the arrows to put your titles in whatever order you like.

The **Checklist** lists every title available to your hero, along with its prerequisites, so you can see what you might be working towards.
`},{id:`hero-notes`,title:`Notes`,summary:`Somewhere to write things down.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-notes-B9V7r_H7.png`,content:`
Click **Notes** in the hero sheet's toolbar to keep notes for your hero - NPCs you've met, clues, debts, grudges, anything you want to remember.

Notes support formatting: headings, bold and italic text, lists and tables.
`},{id:`hero-conditional`,title:`Conditional features`,summary:`Bonuses that only apply some of the time.`,image:null,content:`
Some features only apply in certain circumstances - while you're wielding a particular weapon, while a stance is active, and so on. Some kits also let you choose which of their damage bonuses to use.

If your hero has any of these, a **Conditional Features** option appears in the hero sheet's toolbar. Use it to switch each one on or off as the situation changes, and the hero sheet updates to match.
`},{id:`hero-respite`,title:`Taking a respite`,summary:`Resetting your hero after a rest.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-respite-BQm6ZjBq.png`,content:`
When your hero takes a respite, click **Respite** in the hero sheet's toolbar, then **Take a Respite**. This:

* Restores all your stamina and recoveries, and removes temporary stamina.
* Removes all conditions.
* Turns your victories into XP.
* Resets your surges and heroic resource to zero.
* Clears your hero's hidden and defeated states.

During a respite your hero can also take one **respite action** - make a project roll, change their kit (or prayer, enchantment, and so on), or attract followers. The panel reminds you of these, and lists any of your hero's own features that can be changed during a respite, so you can make those changes there and then.
`},{id:`hero-customize`,title:`Customizing your hero`,summary:`Adding anything the rules don't cover.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-customize-6zQjKkCP.png`,content:`
Need to give your hero something that isn't strictly by the book - a boon from your director, an extra skill, a bonus to a characteristic? Click **Customize** in the hero sheet's toolbar, then the **+** button. You can add:

* **Abilities** - a class ability your class doesn't normally offer you, or a custom ability you write yourself.
* **Bonuses** - characteristic bonuses, stat bonuses (stamina, speed, stability and so on), condition immunities, damage immunities and weaknesses, potency resistance, and roll modifiers.
* **Game content** - an extra ancestry feature, complication, kit or perk.
* **NPCs** - artisans, sages, retainers, and companions or mounts.
* **Skills** - gain a skill, or lose one.
* **Miscellaneous** - languages, movement modes, weapon and armor proficiencies, and size.

Each customization is listed in the panel, where you can open it to change it, or delete it.

You can also change the name and details of any of your hero's existing abilities: open the ability and use the customize option to make it your own.
`},{id:`hero-options`,title:`Hero options`,summary:`Tutorial mode, and changing a hero's sourcebooks.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-options-Od0OuxNa.png`,content:`
**Options** (in the hero sheet's toolbar; it may be under the **...**) holds settings that apply to this hero alone:

* **Tutorial Mode** - for new players. A hero in tutorial mode gains their abilities in stages, rather than all at once, so there's less to learn in the first few sessions. Each stage says what's held back; move on to the next when you're ready.
* **Sourcebooks** - which sourcebooks this hero can use. This is the same list as on the Start page of the [hero builder](#/help/hero-sourcebooks), and you can change it here without rebuilding your hero.
`},{id:`hero-retinue`,title:`Retinue`,summary:`Companions, retainers, summons and followers.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-retinue-BlDBOcZj.png`,content:`
If your hero has a companion, a mount, a retainer, followers, or can summon creatures, a **Retinue** tab appears on the hero sheet.

It shows the stat block for each of them.

To keep track of them in play, switch from the **You** tab to the **Retinue** tab above your conditions and triggered actions (down the right of a wide screen, or in the sheet that opens from the bar at the bottom). Click **Track Retinue Stats** to add a companion, a retainer or a squad of summoned creatures. You can then track their stamina, add creatures to a squad as you summon them, and mark them as defeated or remove them as the encounter goes on. If you have a set number of minions that should be active, the app reminds you if the count is off.
`},{id:`hero-followers`,title:`Followers`,summary:`Artisans, sages and retainers.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-followers-BCfMOybP.png`,content:`
As your hero's **renown** grows, they attract **followers** - one for every 3 renown. When you can take on another, the **Resources** panel says so under **Renown**, with buttons to add one:

* **Add an artisan** - someone who can help with crafting projects.
* **Add a sage** - someone who can help with research projects.
* **Add a retainer** - a follower who fights alongside you, with their own stat block.

Each follower has a name, characteristics, skills and languages; click one to customize it. Followers appear on the [Retinue](#/help/hero-retinue) tab of the hero sheet.

When you work on a [project](#/help/hero-projects), you can choose a follower to work on it for you.
`},{id:`hero-classic`,title:`Classic view and printing`,summary:`A printable character sheet.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-classic-DqkVK0cV.png`,content:`
The selector in the header of the hero sheet switches between three views:

* **Interactive View** - the on-screen hero sheet.
* **Classic View** - a traditional, printable character sheet laid out in pages.
* **Standard Abilities** - a reference sheet of the actions every hero can take.

The Classic View is the one to use if you're playing with pen and paper. From here, **Export** saves the sheet as a PDF, in standard or high resolution. In the Standard Abilities view, **Export** saves the reference sheet as a PDF.

You can control how the classic sheet looks under **Heroes - Classic View** and **Classic View** in [Settings](#/help/settings): page size and orientation, color or black and white, whether to include your hero's current stamina and conditions, which class features to show, and so on.
`},{id:`hero-export`,title:`Exporting and sharing a hero`,summary:`Copying, exporting, and deleting heroes.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-export-BdfLuCdw.png`,content:`
The buttons in the header of the hero sheet are:

* **Edit** - opens the [hero builder](#/help/hero-builder).
* **Copy** - makes a duplicate of the hero, which you can then change. Useful for trying out a different build.
* **Export** - **Export as Data** saves the hero as a \`.ds-hero\` file, which you can keep as a backup, or send to someone else to import. To export a PDF, switch to the [Classic View](#/help/hero-classic) first.
* **Delete** - removes the hero. You'll be asked to confirm, and it can't be undone, so export the hero first if you might want them back.
* **Close** - returns to the hero list.
`},{id:`hero-mobile`,title:`Playing on a phone or tablet`,summary:`The hero sheet on a small screen.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/hero-mobile-BdaBuqXb.png`,content:`
Forge Steel works on phones and tablets as well as on a computer, and the hero sheet is designed to be used at the table on a small screen.

On a phone:

* The buttons in the header show only their icons.
* Your hero's name, characteristics, resources and statistics are at the top of the sheet. Their details are a row of chips under their name: swipe along it, or tap **All details**.
* The whole sheet scrolls as one page. As you scroll down, your hero's name and numbers move out of the way, and the tabs and the ability filter stay at the top.
* Along the bottom is a bar with your stamina, recoveries and heroic resource, and any conditions you have. Tap it to open a sheet where you can change them: take damage, heal, spend a recovery, gain and spend your heroic resource and surges, and add or remove conditions. Your triggered actions and roll modifiers are there too. Swipe its handle down, or tap outside it, to close it.
* The toolbar (Resources, Vitals and so on) shows as many buttons as there's room for; the rest are under the **...** button.
* Your abilities are a list, not cards: tap one to open it. The row of ability filters becomes a drop-down list.
* Panels - like the roll panel or the vitals panel - fill the screen.

If you play from your phone, consider [installing the app](#/help/install-app), so it opens in its own window without the browser's toolbars, and works without a signal.

Remember that your heroes are stored on the device you made them on. To use a hero on your phone that you built on your computer, export it and import it on your phone; see [Exporting and sharing a hero](#/help/hero-export). Or keep your heroes in Dropbox, and they'll be on every device; see [Storing your data in Dropbox](#/help/dropbox).
`},{id:`party`,title:`Party overview`,summary:`All your heroes side by side.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/party-BxlkyBO5.png`,content:`
If a folder has two or more active heroes, the **Party** button on the Heroes screen shows them side by side: their characteristics, stamina, recoveries, heroic resources, skills, languages and equipment.

This is useful for directors, too - it's an easy way to see what the party can do, and which skills they're missing.

Hidden heroes are left out; see [Your heroes](#/help/hero-list).
`}]},I={id:`homebrew`,title:`Homebrew`,topics:[{id:`homebrew-create`,title:`Creating homebrew`,summary:`Making your own content.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-create-BjxdBCm0.png`,content:`
You can create homebrew versions of anything in the Library. Pick a category and click **Add**. You can:

* **Create** something from scratch.
* **Import** a file someone has exported for you.
* For encounters, **Paste a Share Code** someone has sent you; see [Exporting and share codes](#/help/share-codes).
* For some categories, **use a premade example**, or have the app generate something for you.

Something you create from scratch opens in the editor. Something premade or generated is just added to your list and selected, ready to use; click **Edit** to change it.

To start from something that already exists, open it and click **Homebrew**, then **Create Homebrew Version**. You get a copy that you can change as much as you like, while the original stays as it was.

Homebrew always lives in one of your own sourcebooks. If you already have one, you'll be asked **Where do you want it to live?** - pick a sourcebook, or **In a new sourcebook**. Your last selected sourcebook is remembered on this device, and its name is bold in the homebrew sourcebook toolbar. If you don't have one yet, one is created for you.

If all you want to do is add to an official class, ancestry, kit, domain or monster group, consider an [extension](#/help/extensions) instead of a copy.
`},{id:`homebrew-sourcebook`,title:`Your homebrew sourcebooks`,summary:`Naming, organising and extending your sourcebooks - including new skills and languages.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-sourcebook-DzO_om2h.png`,content:`
Everything you make lives in one of your homebrew sourcebooks. You can have as many as you like - one per campaign, one per idea, or one for everything.

To manage them, open the **View** menu in the Library and turn on the **Homebrew** toolbar. It lists your sourcebooks, with buttons to **add** a new one and to **import** one from a file. The eye icon next to a sourcebook shows or hides it in the Library, like any sourcebook.

Click one of your sourcebooks to open it. Along with everything in it, you'll see buttons to:

* **Edit** - change its name and description. You can also add your own **languages** and **skills** here. Once you've added them, they can be chosen by heroes who use the sourcebook, just like the official ones. Give each language its related languages, and each skill its skill list.
* **Export** - save the whole sourcebook as a file, to share or keep safe.
* **Update** - replace the sourcebook's contents with a newer version of the same sourcebook, from a file. Heroes that use the sourcebook pick up the new content.
* **Delete** - remove the sourcebook and everything in it. You can't undo this, so export it first if you might want it again.

To move an element from one of your sourcebooks to another, open it in the Library and use **Move**.

**Sharing with your players**: export the sourcebook and send them the file. They can import it from the **Homebrew** toolbar in the Library, or from the **Start** page of the [hero builder](#/help/hero-sourcebooks). If you change your homebrew, send them the new file, and ask them to click **Update** on their copy of the sourcebook and choose the new file. (Importing it instead would add it as a second sourcebook, and their heroes would still be using the old one.)
`},{id:`homebrew-editor`,title:`The homebrew editor`,summary:`Editing your own content.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-editor-B0Aa-ezf.png`,content:`
Every editor works the same way: the element you're editing is on the left, and a live preview is on the right, so you can see exactly how your changes will look.

The left-hand side is split into tabs - typically the element's name and description first, then its features, abilities, statistics, and anything else particular to it. Work through them in any order.

**Features and abilities** can be anything from a line of text to a full power roll with tiered effects, keywords, distance and target. Add as many as you need.

When you're done, click **Save Changes**. **Cancel** throws away your changes.

Some editors give you extra help to keep your creations balanced. See [Kit balancing](#/help/kit-tuning) and [The monster builder](#/help/monster-builder).

If you'd like to copy and paste features and abilities between elements, switch on **Show clipboard buttons** under **Homebrewing** in [Settings](#/help/settings).
`},{id:`homebrew-feature`,title:`Writing features`,summary:`The feature editor, and the different kinds of feature.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-feature-Cs7NyBGZ.png`,content:`
Almost everything a hero or monster has is a **feature** - from a line of descriptive text to a choice of abilities. Whenever an editor has a list of features, click **Add** to make a new one, then fill it in:

* **Name** and **description** - shown on the hero sheet.
* **Feature Type** - what the feature actually does in the app. Click to choose from the list.

The simplest type is **Text**: the feature just shows its description, and the app doesn't do anything with it. That's fine for anything that only matters at the table. The other types let the app apply the feature for you. They include:

* **Bonuses** - to stamina, speed, stability, recoveries, characteristics, damage, saving throws and so on. These are added to the hero's statistics automatically.
* **Abilities** - an ability the hero (or monster) can use; see [Writing abilities](#/help/homebrew-ability). There are also features that change other abilities: their cost, damage, distance or keywords.
* **Choices** - a set of options, of which the hero chooses one or more. Options can be any other kind of feature. There are also specific choices: of a skill, a language, a kit, a domain, a perk, a title, an item, a class ability, or a feature from another ancestry.
* **Grants** - a skill, a language, a proficiency, a perk, a condition immunity, damage immunity or weakness, a movement mode, or a different size.
* **Heroic resources** - a class's heroic resource, and the ways of gaining it.
* **Companions**, **followers**, **retainers** and **summons** - creatures the hero gets to control; see [Retinue](#/help/hero-retinue).
* **Roll modifiers** - edges, banes and bonuses that apply to certain rolls; they show up in the roll panel when they might apply. See [Rolling dice](#/help/hero-rolls).
* **Toggles** and **switches** - features the player can turn on and off, or set a value for, during play. They show up as [conditional features](#/help/hero-conditional) on the hero sheet.
* **Multiple Features** - a bundle of other features, granted together.

If you're not sure which type to use, start with **Text**. Everything still works; the player just has to apply the effect themselves.

The **Preview** tab shows how the feature will look on the hero sheet.
`},{id:`homebrew-ability`,title:`Writing abilities`,summary:`The ability editor: power rolls, keywords, distance and targets.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-ability-Ix5D80jW.png`,content:`
The ability editor is used for every ability in the game - a hero's signature ability, a monster's strike, a kit's signature, a terrain object's effect. It has four tabs:

* **Ability** - the name, and a description (the flavour text in italics).
* **Type** - whether it's a **main action**, a **maneuver**, a **triggered action** (with its trigger), a free maneuver, and so on. This decides which tab of the hero sheet it appears on. You also set its **cost** here, in heroic resource or malice.
* **Usage** - its **keywords** (Magic, Melee, Ranged, Strike, Weapon and so on), its **distance** (melee, ranged, burst, cube, line, aura, wall, self, special) and its **target** ("one creature or object", "each enemy in the area", and so on).
* **Content** - what the ability actually does, built up from sections: a **Power Roll**, with the characteristics it uses and its three **tiers**; **Text**; **Field** sections, which have a header (such as "Effect" or "Spend") and can have a cost; and **Package** sections.

For power rolls, write the tiers the way the rulebook does ("2 + M damage; A < WEAK, prone"). On the hero sheet, the app can then work out the actual numbers from the hero's characteristics and kit.

The preview at the right shows the ability as it will appear on the hero sheet or the monster's stat block.
`},{id:`homebrew-ancestry`,title:`Homebrew ancestries`,summary:`Signature and purchased traits, ancestry points, and cherry-picking.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-ancestry-CXAZwnQg.png`,content:`
The ancestry editor has four tabs on the left:

* **Ancestry** - name and description.
* **Signature Traits** - the features every member of the ancestry has.
* **Purchased Traits** - how many **ancestry points** a hero has to spend, and the traits they can buy. Give each trait a **Cost** of 1 or 2 points.
* **Culture** - the culture that's typical for the ancestry: its language, environment, organization and upbringing.

On the right, beside the **Preview**, is the **Cherry Pick** tab. It lists every signature trait, and every 1-point and 2-point purchased trait, from every other ancestry, so you can build a new ancestry out of existing parts. Search for the trait you want and click **Import** to add it to yours, as a signature trait or as a purchased trait at the same cost.

Remember that for heroes to choose your ancestry, they need to switch on its sourcebook; see [Choosing sourcebooks](#/help/hero-sourcebooks).
`},{id:`homebrew-background`,title:`Cultures, careers and complications`,summary:`Homebrewing a hero's background.`,image:null,content:`
These three editors are smaller than most:

* **Culture** - on the **Details** tab, choose whether it's an ancestral, professional or regional culture, its **language**, and its **environment**, **organization** and **upbringing**. Each aspect brings its own skill choice with it.
* **Career** - the **Features** tab holds what the career grants (skills, languages, a perk, renown, wealth and project points); the **Inciting Incidents** tab holds the list of incidents a hero can choose from.
* **Complication** - the **Features** tab holds its benefit and drawback. Use a **Text** feature for anything that's purely descriptive, or a bonus, a skill, or a choice to have the app apply it for the hero. See [Writing features](#/help/homebrew-feature).

The same goes for **domains**, which have a **Levels** tab for the features they grant at each level, **Default Features** that every conduit with the domain gets, and **Resource Gains** for the extra ways the domain lets a hero gain piety.

And for **titles**: the **Details** tab sets its **echelon** and **prerequisites**, and the **Options** tab holds the benefits a hero can choose between.
`},{id:`homebrew-class`,title:`Homebrew classes and subclasses`,summary:`Building a class level by level.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-class-CCGufoJs.png`,content:`
Classes are the biggest thing you can homebrew. The class editor has these tabs:

* **Class** - name and description.
* **Details** - whether it's a standard class or a **master class**, what its subclasses are called (doctrine, aspect, college...), how many subclasses a hero chooses, and its **primary characteristics** - or several sets of them, if a hero can choose between them.
* **Levels** - the features gained at each of the ten levels. This is where the class's stamina, recoveries, heroic resource, kit choice, ability choices and perks go.
* **Abilities** - every ability the class can use. Give each one a cost (signature abilities have none), and the hero builder will offer it whenever a feature lets the hero choose an ability of that cost.
* **Subclasses** - each subclass, with its own levels and abilities.

**Subclasses on their own**: if you want to add a subclass to an existing class, you don't need to copy the class. Create it in the **Subclasses** category of the Library instead, and choose which class it belongs to (or let it be used by **any class**). Then create an [extension](#/help/extensions) to the class, or just switch on the subclass's sourcebook for your hero.

Building a class takes time; the preview on the right shows the class as it will appear in the Library, so you can check your work as you go. The best way to test it is to build a hero with it.
`},{id:`homebrew-item`,title:`Items, imbuements and projects`,summary:`Homebrewing treasure and crafting.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-item-DSFdd7qz.png`,content:`
The **item** editor has these tabs:

* **Item** - name and description.
* **Details** - the **item type** (consumable, trinket, leveled treasure, artifact and so on), its **keywords**, and its **effect** - the text that's shown when someone looks at it.
* **Levels** - for leveled treasure, what the item does at 1st, 5th and 9th level. Each level can have features of its own; for instance, a bonus to stamina that the app adds to the hero who carries it. Use **Add a Level** to add one.
* **Crafting** - the **project** for making it: its item prerequisites, the source a crafter needs to read, which characteristics can be used, and its goal.

**Imbuements** work in a similar way: choose the **item type** they apply to, their **level**, and the **feature** they add.

**Projects** that aren't about making an item - research, training, building a stronghold - have their own editor. Set the **source**, **characteristics**, **item prerequisites** and **goal**.

Hand a homebrew item to a player by copying its share code; see [Exporting and share codes](#/help/share-codes).
`},{id:`kit-tuning`,title:`Kit balancing`,summary:`Keeping homebrew kits in line.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/kit-tuning-CHkDwWM5.png`,content:`
When you're creating a homebrew kit, the **Tuning** tab - beside the **Preview** on the right of the editor - checks it against the guidelines the official kits follow.

Each bonus a kit grants - stamina, speed, stability, disengage, damage and distance - is worth a certain amount of **power**, and an official kit's bonuses add up to exactly 8. The tuning panel shows your kit's total, and checks the other limits too: no more than +12 stamina, +3 speed or +3 stability, and either a disengage bonus or a stability bonus, but not both. It also shows which armor your kit's stamina bonus suggests.

That way you can make the kit you want without accidentally making the best kit in the game.
`},{id:`homebrew-monster-group`,title:`Homebrew monster groups`,summary:`Information, malice, monsters and customization.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-monster-group-CPUJL6Wo.png`,content:`
A monster group holds everything about a set of related monsters. Along the top of its editor is a row of tokens: the **Group** itself, then each of its monsters. Click one to edit it. The group has five tabs:

* **Monster Group** - the group's name, description and portrait.
* **Information** - the background sections for the group: lore, combat tactics, what the monsters want, and so on.
* **Malice** - the group's **malice features**: abilities the director can spend malice on when these monsters are in a fight.
* **Monsters** - the monsters themselves. Edit one in the [monster builder](#/help/monster-builder), or add a new one.
* **Customization** - optional **add-ons** that a director can apply to the group's monsters to make variants, each with its own EV cost.

To get a head start on a new monster, click **+** on the Monsters tab and choose **Generate a monster**. Pick a level, organization and role, and a monster is generated for the group from the published monsters most like it: its EV, Stamina and free strike follow the rules for that level, and its characteristics, movement and features are drawn from those monsters, with their names swapped for the new monster's. If there aren't enough monsters exactly like it, it widens the search (to the same level and organization, say) and adjusts the damage and potencies of what it borrows. Read the result through and adjust it before you use it.

When you're editing a monster, its own tabs cover its **type** (level, role, organization - including minion, retainer or villain - and keywords), its **stats** (size, speed, stability, stamina, free strike), its **characteristics**, and its **features** and abilities.

Monsters you create can be used in encounters straight away; see [The encounter builder](#/help/encounter-builder).
`},{id:`monster-builder`,title:`The monster builder`,summary:`Building monsters, with help from the ones that already exist.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/monster-builder-C76X-1zK.png`,content:`
Monsters are built as part of a monster group. Open your group in the editor, then click a monster in the row of tokens at the top to edit it. Click **Group**, at the start of the row, to go back to the group itself.

The monster builder gives you lots of help on top of the usual editor:

* **Suggested Statistics** - based on your monster's level, role and organization, the app suggests values for its stamina, damage, speed and characteristics. The number on the tab is how many of your monster's statistics don't match.
* **Similar Monsters** - lists existing monsters like yours, and the range of values they use, so you can see how your monster compares. You can choose what "similar" means (level, role, organization, size) under **Monster Builder** in [Settings](#/help/settings).
* **Example Abilities** - abilities taken from similar monsters, which you can add to your monster with a click.
* **Genesplice** - the lightning button on the Similar Monsters panel mixes features from existing monsters together to create something new. Keep clicking until you see something you like.

If you give your monster a **portrait**, the **Monster** tab shows it as a paper standee, as it would look on the table. Drag it to turn it around.

The group itself has its own tabs, for its information and its malice features.
`},{id:`homebrew-terrain`,title:`Homebrew terrain`,summary:`Traps, hazards and other dynamic terrain.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/homebrew-terrain-BuBmU8O3.png`,content:`
The terrain editor has these tabs:

* **Terrain** - name and description.
* **Stats** - its **category**, **level**, **role**, **encounter value**, **stamina** (a base amount, plus any extra per square), and **size** - either a standard size, or a custom one such as "3 x 3 squares".
* **Damage** - its **immunities** and **weaknesses**.
* **Sections** - what it does, as a list of sections. Each section can hold text and abilities.
* **Customization** - optional upgrades that change what the terrain does, each with an EV **cost** that's added to the terrain's EV when it's chosen.

Once saved, your terrain can be added to encounters like any other; see [Terrain](#/help/library-terrain).
`},{id:`extensions`,title:`Extensions`,summary:`Adding to official content without copying it.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/extensions-JBbV-RL9.png`,content:`
An **extension** adds to, or changes, an existing ancestry, class, subclass, kit, domain or monster group - without making a copy of it.

For example, if you've designed a new ability for the Tactician, an extension adds it to the Tactician's list of options. The Tactician stays as published, and there's no second Tactician cluttering up the Library.

To create one, open the element in the Library and click **Homebrew**, then **Create Extension**. For your own homebrew, and for subclasses, click **Extend** instead. An extension can:

* Add abilities, features, and options to choices that already exist.
* Replace a feature with your own version. Heroes who already had the original keep the choices they made, as long as the replacement still offers them.
* For monster groups: add monsters and malice features.

**How extensions are used**:

* **Heroes** opt in to extensions one by one, on the **Details** page of the [hero builder](#/help/hero-details). An extension only applies if its sourcebook is switched on for that hero.
* **Monster groups** are extended wherever the extension's sourcebook isn't hidden - in encounters, maps and adventures.

All the extensions you've made are listed in the **Extensions** category of the Library.
`}]},L={id:`library`,title:`Library`,topics:[{id:`library`,title:`Browsing the Library`,summary:`Every element of the game, official and homebrew.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/library-nF0hIskB.png`,content:`
The **Library** holds all the content in the game. The list on the left is split into three groups:

* **For Players** - ancestries, careers, classes, complications, cultures, domains, imbuements, items, kits, perks, projects, subclasses and titles.
* **For Directors** - adventures, encounters, monster groups, montages, negotiations, tactical maps, regional maps and terrain.
* **For Homebrewers** - extensions.

Each category shows how many elements it holds. Pick one to see everything in it, then click an element to see its full details. Use the search box in the header to find something by name. To give the element more room, open the **View** menu and switch off **Sidebar** to hide the lists.

Everything in the Library comes from a **sourcebook** - the official rules, third-party publishers, the community, or your own homebrew. Use the **View** menu to show the sourcebook toolbars, where you choose which ones are shown; see [Sourcebooks](#/help/sourcebooks).

The **Add** button creates something new in the current category; see [Creating homebrew](#/help/homebrew-create). The other buttons in the header depend on what you're looking at; see [Working with an element](#/help/library-element).
`},{id:`library-element`,title:`Working with an element`,summary:`The buttons in the header of a Library element.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/library-element-CvuDT3qr.png`,content:`
When you're looking at an element in the Library, the header has buttons for what you can do with it. Which ones appear depends on the element and where it came from:

* **Start** - for encounters, montages, negotiations, tactical maps and regional maps: adds it to the current session, ready to run. See [The Session screen](#/help/session).
* **Homebrew** - for official and other published content: makes a copy in one of your homebrew sourcebooks, which you can then change. For classes, ancestries, kits, domains and monster groups you can create an **extension** from here instead; see [Extensions](#/help/extensions).
* **Extend** - for your own homebrew, and for subclasses: creates an extension to it.
* **Edit** - for your own homebrew: opens it in the [editor](#/help/homebrew-editor).
* **Copy** - makes a duplicate of a homebrew element, in whichever of your sourcebooks you choose.
* **Move** - moves a homebrew element into a different sourcebook.
* **Export** - saves the element as a data file or a PDF, or copies a share code. See [Exporting and share codes](#/help/share-codes).
* **Delete** - removes a homebrew element.

Many elements also have a view selector, like the hero sheet. The second view lays the element out for printing, or as a classic stat block.
`},{id:`library-hero-content`,title:`Library categories for heroes`,summary:`What each of the "For Players" categories holds.`,image:null,content:`
The **For Players** categories of the Library hold everything a hero can be built from:

* **Ancestries** - the species a hero can belong to. See [Ancestries and cultures](#/help/library-ancestries).
* **Cultures** - where a hero grew up. Grouped by type: ancestral, professional, regional and bespoke.
* **Careers** - what a hero did before adventuring, with their inciting incidents.
* **Classes** and **Subclasses** - see [Classes, subclasses and domains](#/help/library-classes).
* **Domains** - the domains a conduit (and some other heroes) draw their power from.
* **Complications** - optional backstory twists, each with a benefit and a drawback.
* **Kits** - the weapons, armor and fighting styles a hero can use. See [Kits](#/help/library-kits).
* **Perks** and **Titles** - see [Perks and titles](#/help/library-perks).
* **Items**, **Imbuements** and **Projects** - see [Items, imbuements and projects](#/help/library-items).

Many lists are split into groups to make them easier to scan: items by type, kits by type, perks by perk list, subclasses by class, titles by echelon, imbuements by level, and terrain by category.

Some things in the game live inside other things - a class's subclasses, an ancestry's typical culture, an item's crafting project. By default these aren't repeated in the Library's lists, but you can include them with the toggles at the top of the list:

* **Cultures**: **Include cultures from ancestries**.
* **Subclasses**: **Include subclasses from classes**.
* **Projects**: **Include projects from items** and **Include projects from imbuements**.
`},{id:`library-ancestries`,title:`Ancestries and cultures`,summary:`Reading an ancestry in the Library.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/library-ancestries-kaS_Xctm.png`,content:`
Open an ancestry in the Library to see it in full. It has several tabs:

* **Overview** - the ancestry's description.
* **Signature** - the trait (or traits) every member of the ancestry has.
* **Purchased** - how many **ancestry points** a hero has to spend, and the traits they can buy with them, with each one's cost.
* **Culture** - the culture that's typical for the ancestry, if it has one.

Cultures have their own category. Each culture lists its language and its three aspects - environment, organization and upbringing - and the skill each one gives.

When you build a hero, the same information is shown as you choose; see [Choosing an ancestry](#/help/builder-ancestry) and [Choosing a culture](#/help/builder-culture).
`},{id:`library-classes`,title:`Classes, subclasses and domains`,summary:`Reading a class in the Library.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/library-classes-DdlnnDUj.png`,content:`
Classes are the largest elements in the game, so the Library splits them into tabs:

* **Overview** - the class's description and its **primary characteristics**.
* **Features** - every class feature, level by level.
* **Abilities** - every ability the class can use, grouped by cost: signature abilities first, then heroic abilities.
* **Subclasses** - the class's subclasses (a fury's aspects, a tactician's doctrines and so on), each with its own features and abilities.

Subclasses also have their own category in the Library, so you can see all of them at once. They're grouped by class. (Subclasses that are built into a class are only shown there if you switch on **Include subclasses from classes**.)

**Domains** are listed separately too, because they're shared: a conduit picks two of them, and other classes or homebrew may use them. A domain shows the features it grants at each level, and the ways it lets a hero gain their heroic resource.

To see how a class actually plays, it can be useful to make a test hero with it - or to use one of the premade heroes; see [Creating a hero](#/help/hero-create).
`},{id:`library-kits`,title:`Kits`,summary:`Weapons, armor, and the bonuses they give.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/library-kits-ByberucC.png`,content:`
A **kit** is the equipment and fighting style a hero uses. Kits are grouped by type in the Library - martial kits, and the stormwight's kits, for example.

Open a kit to see:

* **Overview** - its description.
* **Stats** - the **armor** and **weapons** it uses, and the bonuses it gives: **stamina**, **speed**, **stability**, **disengage**, and **melee** and **ranged damage** and **distance**.
* **Features** - its signature ability, and any other features.

When a hero uses a kit, its bonuses are added to their statistics and abilities automatically. Some classes can't use kits, and some have their own kind instead; the hero builder only offers the kits your hero can use.

The kit's weapon and armor types matter for treasure, too: some leveled treasures can only be used with particular kinds of weapon or armor, and the hero sheet warns you if a hero's kit doesn't allow an item they're carrying.
`},{id:`library-perks`,title:`Perks and titles`,summary:`Perk lists, and the titles heroes can earn.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/library-perks-BqGisv0B.png`,content:`
**Perks** are small, mostly non-combat benefits. They're grouped in the Library by perk list - crafting, exploration, interpersonal, intrigue, lore and supernatural. Heroes gain perks from their career and as they level up; whenever a feature gives you a perk, it says which lists you can choose from.

**Titles** are earned through deeds in play, rather than by leveling up. They're grouped by **echelon**. Each title shows its **prerequisites** - what a hero has to do to earn it - and a set of benefits, of which a hero chooses one.

To give a title to a hero, open their [titles](#/help/hero-titles) on the hero sheet. Directors can hand out titles with a share code; see [Exporting and share codes](#/help/share-codes).
`},{id:`library-items`,title:`Items, imbuements and projects`,summary:`Treasure, crafting, and downtime projects.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/library-items-boMvpCCN.png`,content:`
**Items** are grouped by type: consumables, trinkets, leveled treasures, artifacts, and the mundane items heroes can make. Open an item to see:

* **Overview** - its description. Its type and keywords are shown beside its name.
* **Features** - what it does and, for a leveled treasure, what it gains at each level.
* **Imbuements** - for an item that can be imbued, the imbuements it has.
* **Crafting** - the **project** for making it: the item prerequisites, the source you need to read, the characteristics that can be used, and the project goal.

**Imbuements** are enhancements that can be added to armor, weapons or implements by crafting. They're grouped by level, and each says what it can be applied to.

**Projects** are things heroes can work on during a respite: crafting, research, and so on. Each shows its prerequisites, its source, the characteristics that can be used for project rolls, and its goal. Crafting projects for items and imbuements are kept with the items and imbuements themselves; to see them in the Projects list, switch on **Include projects from items** or **Include projects from imbuements**.

To give an item to a hero, add it to their [inventory](#/help/hero-inventory); to start a project, use their [projects](#/help/hero-projects).
`},{id:`library-terrain`,title:`Terrain`,summary:`Traps, hazards, fieldworks and other dynamic terrain.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/library-terrain-CdhXe5Je.png`,content:`
**Dynamic terrain** objects are things in an encounter that do something - a pit trap, a pillar that can be toppled, a ballista, an altar, a magical hazard. Each has its own stat block, and an **EV** (encounter value) so it can be counted towards the difficulty of an encounter, like a monster.

In the Library, terrain is grouped by category: environmental hazards, fieldworks, mechanisms, power fixtures, siege engines and supernatural objects. Open a terrain object to see its **level**, **role**, **size** (in squares), **stamina**, any **immunities** and **weaknesses**, and what it does. Some terrain can be **customized** with upgrades that raise or lower its EV.

To use terrain in a fight, add it to an encounter in the [encounter builder](#/help/encounter-builder). When you run the encounter, its terrain is listed on the **Terrain** tab, where you can track its stamina, choose its upgrades, and see its abilities. See [Terrain in an encounter](#/help/run-terrain).

Like monsters, you can switch terrain to the **Classic** view to see a printable stat block, and export it as a PDF.
`},{id:`monsters`,title:`Monsters`,summary:`Monster groups, individual monsters, and filters.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/monsters-DsGhNeyK.png`,content:`
Monsters in **DRAW STEEL** come in groups - goblins, demons, undead and so on - each with its own malice features and shared information.

In the **Monster Groups** category of the Library, use the toggle in the list to switch between seeing **Groups** and individual **Monsters**. Monster view is useful when you're looking for "a level 3 brute" rather than "a goblin". In Monsters view, click the filter button beside the toggle to narrow the list down by keyword, role, organization, size, level and EV; use the search box in the header to find a monster by name.

Click a monster to see its full stat block.

To homebrew a monster, switch to Group view: monsters are created and edited as part of a group. See [The monster builder](#/help/monster-builder).
`},{id:`sourcebooks`,title:`Sourcebooks`,summary:`Official, third-party, community and homebrew content.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/sourcebooks-DG05pPbL.png`,content:`
Every element in the Library belongs to a sourcebook. To see them, open the **View** menu at the top of the Library and turn on the sourcebook toolbars you want. There are three, and the app remembers which ones you've turned on:

* **Official** - content published by MCDM.
* **Third Party and Community** - content from other publishers (used with permission), and from the **DRAW STEEL** homebrew community.
* **Homebrew** - your own sourcebooks.

Use the eye icon next to a sourcebook to show or hide it. Hidden sourcebooks don't appear in the Library, and their monsters aren't used when generating encounters. (Hiding a sourcebook here doesn't affect your heroes; each hero has its own list. See [Choosing sourcebooks](#/help/hero-sourcebooks).)

Click a sourcebook's name to see everything in it.

The **Homebrew** toolbar also has buttons to **add** a new sourcebook to keep your homebrew in, and to **import** a sourcebook file someone has sent you. Click one of your sourcebooks to give it a name and description, or to **export** it to share. This is the way to hand your homebrew to your players: they import the file on the Start page of the hero builder. See [Your homebrew sourcebooks](#/help/homebrew-sourcebook).
`},{id:`share-codes`,title:`Exporting and share codes`,summary:`Sharing an element with someone else.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/share-codes-CsEMYrf2.png`,content:`
The **Export** button on a Library element gives you several ways to get it out of the app:

* **Export as Data** saves it as a file, which someone else can import into their own Library.
* **Export As PDF** and **Export As PDF (high res)** save a printable copy of it. These are available for encounters, montages, negotiations, monsters and terrain, once you've switched to the **Classic** view.
* **Copy Share Code** - for items, monsters, titles and encounters - copies a short code to your clipboard.

Share codes are the quickest way to hand something over: paste the code into your group's chat, and whoever gets it can bring it in with an import button. A player can import an item into their hero's [inventory](#/help/hero-inventory), or a title into their [titles](#/help/hero-titles); a director can bring an encounter's share code into their Library: go to **Encounters**, click **Add**, then **Paste a Share Code**.
`},{id:`library-print`,title:`Printing Library elements`,summary:`Printable cards and stat blocks.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/library-print-zYsssPqz.png`,content:`
Most Library elements have a view selector at the top right. Use it to switch from the normal view to one designed for paper:

* For **player-facing** elements - ancestries, classes, kits, items, titles and so on - and for **adventures**, choose **Print**. This opens a page laid out for printing. Use your browser's **Print** command (Ctrl+P, or Cmd+P on a Mac) to print it, or to save it as a PDF.
* For **encounters**, **montages**, **negotiations**, **monster groups** and **terrain**, choose **Classic**. This shows the element as it would appear in a printed book. From there, **Export** can save it as a PDF.

To get back to the Library from the print page, use your browser's **Back** button.
`}]},R={id:`prep`,title:`Directors: Prep Time`,topics:[{id:`encounters`,title:`Encounters`,summary:`Designing balanced combat encounters.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/encounters-x-Wzs96K.png`,content:`
Open the **Encounters** category of the Library to see your encounters, and the examples that come with the app. The list shows each encounter's difficulty, EV, and the party it was built for.

An encounter has these tabs:

* **Overview** - its description, its **difficulty** for your party, and its objective.
* **Groups** - the monsters and terrain, group by group.
* **Stat Blocks** - full stat blocks for everything in it.
* **Treasure** - the items its monsters are carrying. This tab only appears when there are some.
* **Malice** - the malice features the monsters can use.

The difficulty is shown on a scale from trivial to extreme, along with the number of monsters, their total strength, and the victories the encounter is worth. It's calculated for the party under **Encounter / Montage Difficulty** in [Settings](#/help/settings) - either the active heroes in one of your folders, or a number, level and victory count you choose.

The **Minis** button lists the miniatures you'll need to run the encounter: how many of each monster, and their sizes.

Switch to the second view in the header to see the encounter laid out for printing.

When you're ready to play, click **Start** to add the encounter to the session. See [Running an encounter](#/help/run-encounter).

To make your own, see [Building an encounter](#/help/encounter-builder) and [Random encounters](#/help/encounter-random).
`},{id:`encounter-builder`,title:`Building an encounter`,summary:`Adding monsters and terrain, and checking the difficulty.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/encounter-builder-sMkDbBdm.png`,content:`
The encounter builder has these tabs on the left:

* **Encounter** - name and description.
* **Monsters** - the monsters in the encounter, arranged in groups. Each group acts together, and shows its EV. Change how many of each monster there are with the **-** and **+** buttons; minions come in squads. **Adjust** lets you tweak a monster for this encounter.
* **Terrain** - terrain objects, such as traps, hazards and fieldworks.
* **Objective** - what the heroes need to do to win; see [Encounter objectives](#/help/encounter-objectives).
* **Notes** - anything you need to remember while running the encounter. Click **+** to add a note.
* **Malice** - the malice features available to the monsters in this encounter.

At the top right, the difficulty bar shows the encounter's total EV against your party's budget, from trivial through easy, standard and hard to extreme. It tells you how much more EV would take the encounter up a level, and suggests how much EV to aim for in each group. Click **Change** to choose the party it's measured against.

Below that, the **Monsters** and **Terrain** tabs list everything in the Library. Search them, sort by name, EV or level, and click **+** to add one to the encounter - or drag it onto the group you want. **Preview** shows the finished encounter.

**Muster** stands the whole encounter up on a table, as paper standees at their proper sizes, with each group on its own mat, so you can see what the heroes will be facing. Reinforcements wait off the edge of the table. Drag to turn the table, or use the left and right arrow keys.

The undo and redo buttons at the end of the left-hand tab bar step back and forward through your changes.
`},{id:`encounter-difficulty`,title:`Encounter difficulty and EV`,summary:`How the app works out how hard a fight will be.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/encounter-difficulty-VxkVH7OC.png`,content:`
Every monster and terrain object has an **encounter value** (EV). Add up the EV of everything in an encounter and you get its **strength**. (Minions are counted in squads: a minion's EV is for a group of four.)

The app compares the encounter's strength against a **budget** for your party. Each hero is worth **4 + 2 x their level** EV - so a 1st-level hero is worth 6, and a 5th-level hero is worth 14. Every two victories the party has earned counts as one extra hero. Then:

* **Trivial** - less than the worth of all the heroes but one.
* **Easy** - less than the worth of the whole party.
* **Standard** - up to the party's worth plus one more hero.
* **Hard** - up to the party's worth plus three more heroes.
* **Extreme** - anything above that.

For example, four 1st-level heroes are worth 24 EV, so an encounter of 24 to 30 EV is standard for them.

The difficulty bar in the [encounter builder](#/help/encounter-builder) shows where your encounter falls, and how much more EV would move it up a step; hover over a band to see its EV range. An encounter's **objective** can change its difficulty as well; see [Encounter objectives](#/help/encounter-objectives).

**Which party?** Difficulty is worked out for the party under **Encounter / Montage Difficulty** in [Settings](#/help/settings). You can use the heroes in one of your folders, or just give a number of heroes, their level and their victories - useful when you're preparing for a group whose heroes aren't in the app. A hero with a retainer counts as an extra hero.

When you start an encounter in the session and the party there doesn't match, the app tells you, and can **rescale** the encounter for you; see [Running an encounter](#/help/run-encounter).
`},{id:`encounter-groups`,title:`Monster groups in an encounter`,summary:`Groups, squads, allies and reinforcements.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/encounter-groups-B-xHU9yt.png`,content:`
In an encounter, monsters are arranged into **groups**. A group takes its turn together - in **DRAW STEEL**, the director activates a group of monsters at a time - so it's worth putting monsters that will fight together in the same group.

In the [encounter builder](#/help/encounter-builder), each group shows its total EV. Add a monster to a group by dragging it there, or by clicking **+**. The buttons on a group duplicate it, move it up or down, or delete it, and a monster's **...** menu moves or copies it to another group. You can do the same while you're running the encounter.

**Minions** come in **squads**. When you add a minion, you get a squad of them; use **-** and **+** to change how many squads there are. To change the number of minions in a squad, click **Adjust** and open **Minion Count**. While you're running the encounter, a squad shares a single stamina pool, and can be given a **captain** - another monster, who gives the squad the benefit listed in the minions' **With Captain** entry.

Click a group's **Edit Group** button (or open the group while you're running the encounter) to give it:

* A **name** and a **colour** - the colour is used to ring the group's tokens on a tactical map, so you can tell your goblins apart.
* A **faction** - enemy, or **ally**. Allies fight on the heroes' side, and take their turns during the heroes' part of the round.
* A round it **arrives in** - so it waits in **Reinforcements** until then. Click **Bring in now** to bring it in early.
`},{id:`encounter-objectives`,title:`Encounter objectives`,summary:`What the heroes need to do to win.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/encounter-objectives-DwlVQxIH.png`,content:`
Not every fight is "defeat all the enemies". An encounter's **objective** says what the heroes need to do to win, when the encounter ends, and how many victories it's worth.

On the **Objective** tab of the [encounter builder](#/help/encounter-builder), choose one of the objectives from the rulebook:

* **Diminish Numbers** - the usual fight. Choose when it ends: when all the enemies are defeated, or sooner - at half strength, when only minions are left, or when the heroes outnumber their foes.
* **Defeat a Specific Foe** - take down a leader or champion.
* **Get the Thing!** and **Destroy the Thing!**
* **Save Another** and **Escort**.
* **Hold Them Off** and **Assault the Defenses**.
* **Stop the Action** and **Complete the Action**.

The tab shows the objective's **success condition** and how it **modifies the encounter's difficulty**.

Depending on the objective, you can say which creatures it's about (the designated foes, the thing's guard, the ward, the allies to save), how many rounds it lasts, and details such as whether the thing is hidden or held, or the ward is delicate. The difficulty bar applies the objective's change - for example **Standard → Easy** when the designated foes are a third or less of the EV; hover over it to see why. Rescaling the encounter for a different party keeps it at the adjusted difficulty.

When you run the encounter, the objective decides when it's won or lost, and how many victories it's worth; see [Running an encounter](#/help/run-encounter).

For an objective of your own, choose **Custom** and describe it in a note; it won't change the encounter's difficulty.
`},{id:`encounter-random`,title:`Random encounters`,summary:`An encounter in a hurry.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/encounter-random-BLvH0WzR.png`,content:`
If you need an encounter right now, the app can make one for you.

In the **Encounters** category of the Library, click **Add** and expand **Generate a random encounter**. Choose **Easy**, **Standard** or **Hard** and, optionally, one or more monster keywords - "undead", "goblin", "beast" and so on - to say what sort of monsters it should use. Click **Generate**.

The new encounter is built for your party, as set under **Encounter / Montage Difficulty** in [Settings](#/help/settings). It's added to your list, ready to run; click **Edit** to change it like any other encounter.

You can also start from one of the **premade examples** in the same menu, which is added in the same way.

A new encounter with no monsters in it yet offers the same thing on the Monsters tab of the [encounter builder](#/help/encounter-builder): under **Start from a budget**, choose a difficulty and click **Generate**.
`},{id:`montages`,title:`Montages`,summary:`Designing montage tests.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/montages-8krY40ex.png`,content:`
A montage test is a group challenge where each hero contributes, over several rounds, to an outcome - escaping a collapsing temple, say, or putting out a fire.

Open the **Montages** category of the Library to see your montages and the examples. The montage builder has these tabs:

* **Montage** - name and description.
* **Scene** - how to set the scene for the players.
* **Sections** - the challenges the heroes can attempt, grouped into sections. For each challenge, list the characteristics, skills and abilities that can be used, and how many times it can be attempted. A section can also have optional **twists**, which the director can bring in to make things harder. Bars in each section show how many of its challenges (and, more faintly, its twists) call on each characteristic, so you can see if it leans on one too heavily, or leaves one out.
* **Outcomes** - what happens on a total success, a partial success, and a total failure.

The preview shows the montage's difficulty, and how many successes and failures it allows, worked out from the size of your party.

Switch to the second view to print it out, or click **Start** to run it. See [Running a montage](#/help/run-montage).
`},{id:`negotiations`,title:`Negotiations`,summary:`Designing negotiations with NPCs.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/negotiations-B5NBQECj.png`,content:`
In a negotiation, the heroes try to persuade an NPC to give them what they want. Open the **Negotiations** category of the Library to see your negotiations and the examples.

The negotiation builder has these tabs:

* **Negotiation** - the NPC's name and description.
* **Details** - their starting **attitude**, which sets their **interest** and **patience**, their **impression** of the heroes, and the languages they speak.
* **Motivations** - the arguments that will move them.
* **Pitfalls** - the arguments that will turn them against the heroes.
* **Outcomes** - what the NPC offers at each level of interest, from "No, and..." to "Yes, and...".

Switch to the second view to print it out, or click **Start** to run it. See [Running a negotiation](#/help/run-negotiation).
`},{id:`maps`,title:`Tactical maps`,summary:`Drawing maps, using battlemaps, or generating them.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/maps-DAGR1cJV.png`,content:`
Open the **Tactical Maps** category of the Library to see your maps. To make a new one, click **Add**. You can:

* **Create** a blank map and draw it yourself.
* **Use a battlemap** - upload an image, or an animated video, and set how many squares wide and high it is. A grid is laid over it.
* **Generate a random map** - choose a kind of map: a dungeon, cavern, building, town streets, harbour, sewers, temple, graveyard, war camp, ship, mine, fortress, ruins, farmstead, wilderness (forest, snow, desert, swamp or volcanic) or starship (intact or derelict). Set its size, and you get a finished map - furnished, lit and decorated - added to your list and ready to use; click **Edit** to change it.

Maps are drawn in an illustrated style, with textured floors, walls and lighting.

In the map builder, the map has a border of empty squares round it, so you can add to it past its edges. The toolbar has a mode for each kind of thing you can add:

* **Map** - the map as a whole: rotate it, or clear it.
* **Tiles** - floors of different kinds: flagstones, grass, water, ice, and so on. Choose **Add**, then drag across squares to make a rectangle of floor; or choose **Outline** at the bottom of the map, then click corners one after another to draw a floor of any shape, finishing by clicking the first corner again. A selected floor has handles for reshaping it: drag a square handle to move a corner, or a round one to bend that side into a curve. Double-click a corner to take it away, or the round handle on a straight side to add a corner there (on a curved side, it straightens it). A shaped floor covers each square more than half inside its outline. Choose **Destroy**, then click a square of floor (or drag across several), to knock a hole in it, leaving rubble behind. Pictures, round floors and shaped floors can't be broken up.
* **Walls** - walls, doors, windows, bars and hedges. Select a wall and click its options button to set:
    * **Blocks movement** - whether connected players can move their minis through it. A curtain can be walked through; most other walls can't.
    * **Blocks line-of-sight** - whether light passes through it. Windows, bars and fences let light through; most other walls don't.
    * **Concealed door** - for doors and portcullises: your players see plain wall until you turn this off, or draw it as open.
    * **Draw as open** - for doors and portcullises: a door is drawn swung open, and a portcullis raised.
    * **Draw as broken** - for windows and stained glass: the glass is drawn smashed, with shards on the floor.

    Choosing a wall's type sets whether it blocks movement and line of sight to suit it, so change these after choosing the type. **Draw as open** and **Draw as broken** only change how the wall looks: to let players through an open door, or light through it, turn off **Blocks movement** or **Blocks line-of-sight** as well.

    To draw a wall, choose **Add** and drag from one corner of a square to another. Dragging between corners that aren't in line draws a wall at an angle; choose **Curved** at the bottom of the map first to draw a curve instead (between corners that are in line, the curve bulges out from the grid line). A selected wall can be switched between straight and curved, and a curve can be turned to bend the other way, or bent further by dragging its round handle. However they're drawn, walls at an angle and curves block movement along the edges of the squares they pass through (a bulge blocks the outline of the squares more than half inside it), so the grid still works as normal. To see these edges, and which squares a curved floor takes in, as faint dashed lines, turn them on in **Settings**, under **Tactical Maps**.

    To smash through a wall, choose **Destroy**, then click it: a square's length of it is knocked out, leaving a gap strewn with rubble (or broken glass, for a window). Only straight walls can be cut.
* **Overlays** - zones such as difficult terrain, hazards and areas of effect.
* **Lights** - light sources. Choose a preset such as a torch, candle or magical light, then adjust its radius, color and flicker.
* **Furniture** - objects such as tables, chairs, barrels, rugs and pools. Click a square to place one, or drag to set its size. You can set whether it blocks movement or line of sight.
* **Stickers** - decorative details such as blood, footprints, rubble and arcane sigils. Place one anywhere on the map, then adjust its size, rotation and color.

Select an item, then drag it on the map to move it. You can also change its properties, add notes or delete it. The undo and redo buttons at the left of the toolbar step back and forward through your changes.

Click **Start** to add the map to the session. There you get two more modes: **Minis**, to place tokens for the heroes, monsters and terrain from your encounters, and **Fog**, to hide parts of the map from your players and reveal it as they explore. See [The second screen](#/help/second-screen).

In the map builder, **Zoom** (in **Map** mode) sets how big the squares are drawn, or fits the map to the window. Everywhere else, the map is sized to fit the space it has.
`},{id:`region-maps`,title:`Regional maps`,summary:`Pinning places of interest on a map of the wider world.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/region-maps-B-B-hI7M.png`,content:`
A regional map is a picture of a wider area - a kingdom, a stretch of wilderness, a city - with places of interest pinned on it. There's no grid: it's for finding the way, not for fights (use a [tactical map](#/help/maps) for those).

Open the **Regional Maps** category of the Library to see your regional maps. To make one, click **Add**, then **Create**, and choose a picture: a map from a published setting, one you've drawn, or one from a map-making tool. Large pictures are shrunk a little when they're loaded, to keep what's saved a sensible size.

In the regional map builder:

* **Drag** the map to move around it, and use the mouse wheel (or pinch, on a touch screen) to zoom in and out. **Fit** shows the whole map.
* Choose **Add place**, then click on the map, to pin a place of interest there. Its details open alongside: give it a name, choose what kind of place it is (a village, city, castle, dungeon, cave, ruin, temple, landmark, camp, danger, treasure, or something else), change its color, and add notes.
* Drag a place's pin to move it. Click a pin to see or change its details, or to remove it.
* **Find a place** picks a place by name and moves the map to it.
* Turn off **Shown to players** to hide a place from your players until the heroes find it. Hidden places are drawn faintly, with a dashed outline.
* Click **Link to...** to link a place to what happens there: a plot point from one of your adventures, an encounter, a montage, a negotiation or a tactical map. A place can have as many links as you like. Clicking a place then lists them: click the info button to read a plot point (and move on to the points inside it or linked from it) or to see an encounter, montage or negotiation; click the start button to start it in the session. Your players never see links.

Click **Start** to add the regional map to the session. You can still add, move and change places there, and reveal hidden places as the heroes discover them. Starting something a place links to adds it to the session alongside the map. To show the map to your players, share it from the **Sharing** button on the Session screen; they see the map, and the places you haven't hidden, but they can't change anything. While a regional map is shared, you and your players can press and hold anywhere on it to ping that spot, just as on a tactical map. See [The second screen](#/help/second-screen).
`},{id:`adventures`,title:`Adventures`,summary:`Bundling everything together.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/adventures-K9s4gQhM.png`,content:`
An adventure brings together everything you need for a scenario: an introduction and hooks for the heroes, a **plot** made of plot points, and the encounters, montages, negotiations and maps that go with each one.

Open the **Adventures** category of the Library to see your adventures. The plot can be shown in two ways:

* **Map** - a flowchart of the plot points, with arrows showing where each one leads, and the points where the plot starts and ends marked. A plot point can hold plot points of its own: it shows how many, and clicking that number (or double-clicking the plot point) opens them.
* **Outline** - every plot point in one list, with the ones inside each indented beneath it.

Either way, each plot point shows what it holds - an icon for each kind of content, and the victories to be won there. **Find in adventure** looks through the plot points' names, their text, and the names of whatever is attached to them. The Library's own search looks inside adventures in the same way.

Click a plot point to read it. When you're running the adventure, you can start any of its elements straight from there.

To read the whole adventure from start to finish, choose **Print** in the view selector at the top right. This sets it out as one document: the introduction, then every plot point in turn, numbered, with the ones inside each straight after it. Under each plot point, **Leads to** says where it goes next; click one to jump to it. Use your browser's **Print** command to print it, or to save it as a PDF (see [Printing Library elements](#/help/library-print)).

**In the editor**, the plot is on one side and whatever you've selected is edited on the other. With nothing selected, that's the adventure itself: its name and description, its **Party** (the heroes it's designed for) and its **Sections** (the introduction and hooks).

To add plot points:

* Type a name in the box under the plot and press Enter. The new plot point follows on from the selected one, and is selected in its turn - so you can type one name after another to lay out a chain. Paste a list of names to add them all at once.
* On the map, the selected plot point has a **+** on its bottom edge. Click it to add a plot point after that one, or drag it onto another plot point to link the two.
* Double-click an empty part of the map to add a plot point that isn't linked to anything. Plot points with no links are set out under the map as **Not connected**.

Getting around the map, and what it tells you:

* Select a linked plot point and every route through it is picked out: the plot points that lead to it and those it leads on to. Everything else is dimmed.
* Under the title, the totals count the plot points and victories. When it matters which way the heroes go, they also say how many victories one route can earn, from the fewest to the most.
* If anything looks like it needs seeing to - a plot point with no name, one that isn't linked to the rest, or something attached that can't be found - the totals say how many **things to check** there are. Click it for the list, and click one to go to it.
* The buttons in the corner zoom the map in and out; click the percentage to go back to full size, or the last button to fit the whole map in. You can also zoom by pinching a trackpad, or with the mouse wheel while holding Ctrl (Cmd on a Mac). Drag an empty part of the map to move around it.
* Inside a plot point, the plot points that hold it are listed above its name; click one to go back up.

To rearrange them, switch to the outline and drag a plot point by its handle: drop it between two others to move it, or onto another to put it inside. The buttons on the selected plot point do the same, a step at a time. Links only run between plot points that sit alongside each other, so moving a plot point into or out of another removes its links. You're told when that happens, and can undo the move.

A selected plot point has four tabs:

* **Plot Point** - name and description.
* **Content** - what happens there, in order. The buttons at the bottom add text, read-aloud text, a note for the director, a power roll or a picture, or attach an encounter, montage, negotiation, map or anything else from the Library. For an encounter, montage, negotiation or map you can make a **New** one instead: the adventure is saved, and the new one opens to be built, already attached to the plot point and named after it. When you save it (or cancel), you come back to the adventure where you left it. Anything attached from your homebrew has an **Edit** button that works the same way: the adventure is saved, the element's own editor opens, and you come back here afterwards. Each piece can be moved up and down, or to another plot point.
* **Links** - where the plot point leads. Give a link a label ("If the heroes are caught") and it's shown on the map.
* **Preview** - the plot point as it will read.

Beside the tabs, **Add Point After** adds the next plot point, and the buttons next to it duplicate or delete this one.
`}]},z={id:`tools`,title:`Tools and Settings`,topics:[{id:`reference`,title:`Rules reference`,summary:`Rules, conditions, skills, languages and standard abilities.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/reference-D8rG6AYr.png`,content:`
Click **Reference** at the bottom right of any screen to look something up without leaving what you're doing. It has five tabs:

* **Rules** - core rules, such as tests, power rolls, movement, and the stages of combat.
* **Conditions** - what each condition does, and how it ends.
* **Skills** - every skill, grouped by skill list.
* **Languages** - every language, with where it's spoken.
* **Abilities** - the standard abilities every hero has: main actions, maneuvers, move actions, triggers and free strikes.

If you open the reference from a hero sheet, it only shows content from that hero's sourcebooks, and picks out the skills and languages the hero has, along with any of their modifiers that apply to tests.
`},{id:`settings`,title:`Settings`,summary:`App-wide preferences.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/settings-BN5ggFF1.png`,content:`
Click **Settings** at the bottom right of any screen. Settings are grouped into sections:

* **Appearance** - how the app looks:
  * Light mode, dark mode, or follow your system.
  * **Show data source** - shows where your data is stored, at the bottom of the screen.
  * **Dice** - what the 3D dice are made of, or **Off** to roll without them. When they're on, you can also choose their colour, the colour of the markings in stone, marble and glitter, and whether they make a sound. See [Rolling dice](#/help/hero-rolls).
  * **Motion** - how much the app moves: **Off**, **Subtle** or **Full**. If your device is set to reduce motion, it's always off.
  * **Signature ability cards** - how your signature abilities stand out from the rest: **None**, **Edge**, **Gilt** or **Foil**.
* **Heroes** - XP per level.
* **Heroes - Interactive View** - the width of ability cards on the on-screen hero sheet.
* **Heroes - Classic View** - what's included on the printable hero sheet: your hero's current state, power roll bonuses, class features, and which standard abilities.
* **Classic View** - page size, orientation, color scheme and text contrast for all printable sheets.
* **Monster Builder** - what counts as a "similar" monster.
* **Encounter Runner** - whether defeated combatants are shown, and which folder's heroes encounters start with.
* **Tactical Maps** - **Measure from the selected mini**: **Off**; **Distance**, to show how many squares the square under the pointer is from the mini you've selected, in a straight line; or **Route**, to show the shortest way the mini could walk there and how long it is. **Show which squares curved floors and walls take in** draws faint dashed lines along the grid edges that curved and angled floors and walls actually use for movement and line of effect.
* **Encounter / Montage Difficulty** - the party to calculate difficulty for: the active heroes in one of your folders, or a number, level and victory count of your choosing.
* **Homebrewing** - clipboard buttons for copying features and abilities.
* **Connections** - Patreon, cloud storage and Dropbox. See [Cloud storage](#/help/cloud) and [Storing your data in Dropbox](#/help/dropbox).

The **Advanced** tab is for **feature flags**: codes that switch on experimental or supporter-only features.
`},{id:`cloud`,title:`Cloud storage`,summary:`Keeping your data in the cloud, for Patreon supporters.`,image:null,content:`
Patreon supporters can keep their heroes and homebrew in the cloud, in the **Forge Steel Warehouse**, rather than only in their browser. That means the same data on every device.

To set it up, open [Settings](#/help/settings) and expand **Connections**:

1. Click **Connect with Patreon** and sign in. If you're a supporter, the app connects to the warehouse automatically.
2. Click **Transfer Data** to open the **Data Transfer** page. Choose what should happen to anything that's already in the warehouse, then click **Merge Local data into Warehouse** to move your existing local heroes and sourcebooks there.
3. Click **Return**, which reloads the app.

The **Data Transfer** page also lets you copy the warehouse's contents back into your browser - but be careful, as this replaces your local data completely.

If you run your own warehouse server, you can connect to it manually from the same section, once you've entered the feature flag for manual warehouse connections on the **Advanced** tab.

When you're connected to a warehouse, you can show where your data is coming from by switching on **Show data source** under **Appearance**.

Not a supporter? You can keep your data in your own Dropbox instead; see [Storing your data in Dropbox](#/help/dropbox). If you're a supporter and you turn Dropbox on, your data is kept in Dropbox rather than the warehouse.
`},{id:`dropbox`,title:`Storing your data in Dropbox`,summary:`Keeping your heroes and homebrew in your own Dropbox, to use them on any device.`,image:null,content:`
You can keep your heroes, homebrew sourcebooks and session in your own Dropbox, rather than only in your browser. That means the same data on every device you use Forge Steel on, and it isn't lost if you clear your browser's data. It's free, and it's off unless you turn it on.

To set it up, open [Settings](#/help/settings) and expand **Connections**:

1. Click **Connect Dropbox**, sign in to Dropbox, and click **Allow**.
2. You're brought back to the **Data Transfer** page. Click **Merge Local data into Dropbox** to copy across the heroes and sourcebooks already in this browser. If you're a Patreon supporter whose data is in the [warehouse](#/help/cloud), click **Merge Patron Warehouse data into Dropbox** as well; the warehouse is left as it is.
3. Click **Return**.

Do the same on each of your other devices, to bring in anything that's only on that device. Merging copies across anything that's only in one place, and never deletes anything. You choose what happens to an item that's in both places: leave it as it is, or overwrite it.

If you don't see **Connect Dropbox**, this copy of Forge Steel isn't set up to use Dropbox.

**Where the files are**

Forge Steel can only see its own folder in your Dropbox, **Apps / Forge Steel**. Each hero and each homebrew sourcebook is a file there, in the same format as an exported one, so you can also import them by hand, or keep a copy somewhere else.

**Working offline**

Forge Steel keeps a copy of your Dropbox files in your browser. If it can't reach Dropbox - you've lost your signal, say - it carries on with that copy, and shows **Working offline**. Your changes are kept in the browser, and saved to Dropbox when it can be reached again.

**Changes on two devices**

If you change a hero on one device, and then change it on another that loaded it before the first change was saved, Forge Steel won't save over the first change. Instead, it asks which version you want:

* **Keep this version** - save the version on this device over the one in Dropbox.
* **Use the Dropbox version** - drop the changes on this device, and reload with the version in Dropbox.

**Stopping**

To stop using Dropbox, click **Stop using Dropbox** under **Connections**. Your files stay in Dropbox, but this browser goes back to the data it had before you connected - so to keep what's in Dropbox, use **Merge Dropbox data into Local** on the **Data Transfer** page first.

You can also remove Forge Steel's access from your Dropbox account settings. The next time Forge Steel loads, it will ask you to sign in to Dropbox again, or stop using it.
`},{id:`backup`,title:`Backup`,summary:`Downloading all your heroes and homebrew.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/backup-W1CwfQkO.png`,content:`
The **Backup** page lists every hero and homebrew sourcebook you've made. Click one to download it as a data file.

You can reach it from the **...** menu at the top right of the welcome screen.

It's worth doing this from time to time, as your data otherwise lives only in your browser (see [Where your data lives](#/help/your-data)). To restore a backup, import the hero files on the Heroes screen (**Add**, then **Import Hero Files**), and the sourcebook files with **Import** on the **Homebrew** toolbar of the Library.
`},{id:`clocktower`,title:`Clocktower`,summary:`A Draw Steel themed script for Blood on the Clocktower.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/clocktower-CVyB33Ip.png`,content:`
Something a little different: the **Clocktower** page holds a **DRAW STEEL**-themed script for the social deduction game *Blood on the Clocktower*, with characters drawn from Draw Steel's classes, ancestries and monsters.

There are two scripts - **Standard**, and **Teensy** for smaller groups. Each shows how many characters it has of each type, then three tabs:

* **Characters** - every character, with its ability. Click one to read in detail how it works.
* **Night Order** - the order characters wake during the night.
* **Jinxes** - special rules for characters that interact with each other.

Click **Copy** to copy the script to your clipboard, ready to import into the Blood on the Clocktower app. If the script has any problems, a warning button appears beside it.

You can reach this page from the **...** menu at the top right of the welcome screen.
`},{id:`about`,title:`About and feedback`,summary:`Reporting bugs, suggesting features, and supporting the app.`,image:`/forgesteel/preview/claude-upstream-sync-2026-12-08/assets/about-B_4thF-c.png`,content:`
Click **About** at the bottom right of any screen to see which version of the app you're using, and links to:

* The issue tracker on GitHub - to report a bug, or suggest a feature.
* The source code - if you'd like to contribute.
* Patreon, or buying the author a coffee - if you'd like to support development.

You can also find people talking about Forge Steel on the MCDM **DRAW STEEL** Discord.

If something goes wrong inside the app, a warning button appears at the bottom right of the screen. Click it to see the details - and please include them if you report the problem.

**FORGE STEEL** is an independent product published under the **DRAW STEEL** Creator License, and is not affiliated with MCDM Productions, LLC.
`}]},B={id:`troubleshooting`,title:`Questions and Troubleshooting`,topics:[{id:`faq-missing-content`,title:`I can't find something`,summary:`Why an ancestry, class, item or monster might not be showing.`,image:null,content:`
If something you expect to see isn't there, it's almost always down to which sourcebooks are switched on. Work through these:

**In the hero builder**: each hero has its own list of sourcebooks. If a third-party class, or your director's homebrew ancestry, isn't offered, open the **Start** page of the builder (or **Options** on the hero sheet) and switch its sourcebook on. See [Choosing sourcebooks](#/help/hero-sourcebooks).

**In the Library**: turn on the sourcebook toolbars from the **View** menu, and check that the sourcebook isn't hidden. See [Sourcebooks](#/help/sourcebooks).

**Someone else's homebrew**: if your director made it, you need their sourcebook file - ask them to export it, then import it. See [Your homebrew sourcebooks](#/help/homebrew-sourcebook).

**An extension**: extensions have to be switched on for each hero, on the **Details** page of the hero builder. See [Extensions](#/help/extensions).

**A subclass, culture or project**: some elements live inside others. In the Library, switch on **Include subclasses from classes**, **Include cultures from ancestries**, or **Include projects from items** / **imbuements** to see them in the list. See [Library categories for heroes](#/help/library-hero-content).

**A search**: check the search box in the header - a forgotten search term hides everything that doesn't match.

**A hero**: check the other folders on the Heroes screen, and the search box. A hero that's missing from the party overview or from an encounter may be inactive - its name is struck through; click its eye icon to make it active again. If you made the hero on another device, or in another browser, it won't be here at all; see [Where your data lives](#/help/your-data).
`},{id:`faq-players-heroes`,title:`Getting your players' heroes`,summary:`For directors: bringing heroes from your players' devices into your session.`,image:null,content:`
Each player's heroes are stored on their own device. For a director to add them to encounters, the heroes need to be on the director's device too:

1. Each player opens their hero and clicks **Export**, then **Export as Data**. This saves a \`.ds-hero\` file.
2. They send you the file - by email, chat or a shared drive.
3. On the Heroes screen, click **Add**, then **Import Hero Files**, and pick the files. You can import several at once.
4. Put the heroes in a folder together (on the **Details** page of the hero builder), then, in [Settings](#/help/settings), choose that folder under **Start encounters with** in the **Encounter Runner** section, and under **Calculate difficulty based on these heroes** in the **Encounter / Montage Difficulty** section.

When you start an encounter, the active heroes in that folder are added automatically.

Remember that these are copies. When a hero levels up or changes their equipment, they need to send you a new file. Importing a hero you already have adds it as a second hero, so delete the old version first.

If your players use homebrew from one of your sourcebooks, their hero files include everything the hero needs, so you don't need anything extra.
`},{id:`faq-encounter-heroes`,title:`Heroes in a director's encounter`,summary:`What happens to a hero's stamina and resources during and after an encounter.`,image:null,content:`
When a director starts an encounter, the heroes in their party are added to it. Within the encounter, the director can track each hero's stamina, conditions, heroic resource and so on, just as the player would on their own hero sheet.

When the director **finishes** the encounter, each hero's state from the encounter - their stamina, recoveries, conditions and resources - is saved back to the hero on the director's device, along with any **victories**, **wealth** and **renown** awarded. Any **hero tokens** awarded go to the party's pool, on the table.

This only affects the director's copy of the hero. Players using the app on their own devices track their own heroes; the two aren't connected. Most groups pick one approach: either the director tracks everyone during combat, or each player tracks their own hero and tells the director when something changes.
`},{id:`faq-homebrew-changes`,title:`Changing homebrew that heroes use`,summary:`How heroes pick up changes to the elements they were built with.`,image:null,content:`
A hero keeps its own copy of everything it's built from - its ancestry, class, kit and so on. That's why you can send a hero file to someone who doesn't have your homebrew, and it still works.

Whenever the app loads, it refreshes each hero's elements from the sourcebooks you have, so a hero picks up any changes made to them since. If a sourcebook is missing, the hero keeps the copy it already has.

So, if you change a homebrew element:

* Heroes **on your device** pick up the change the next time the app loads. Changes to extensions are applied straight away.
* Heroes **on other devices** only pick it up once the player has updated their copy of the sourcebook: they click the sourcebook on the **Homebrew** toolbar of the Library, click **Update**, and choose your new file. See [Your homebrew sourcebooks](#/help/homebrew-sourcebook).

The choices a player made - which abilities they took, which skills they picked - are kept, as long as the updated element still offers them. If you remove an option that a hero had chosen, that hero needs to choose again; the hero builder shows the step as needing attention.
`},{id:`faq-connected-players`,title:`A player can't connect`,summary:`Why a player's device might not be able to join your session, and what to do.`,image:null,featureFlag:_.connectedPlayers.code,content:`
*Connected players is still being developed.*

When players join your session from their own devices, each device connects directly to yours wherever it can. Most home and office wi-fi networks allow this, but some networks don't:

* **Mobile data**: most mobile networks block direct connections between devices.
* **Some other networks**: networks at schools, workplaces, hotels and cafés, and a few home internet providers, can block them too.

On those networks, the device connects through a **relay server** instead, which passes everything between the two devices. That usually works, but occasionally it can't: the relay can't be reached from that network, or it has used up its monthly allowance.

When a device can't connect either way, it shows a warning saying it **couldn't connect** to the director's device.

**What to do**:

* Connect the device to wi-fi instead of mobile data.
* If it's already on wi-fi, try a different network - a phone's hotspot doesn't usually help, as it uses mobile data.
* If nothing works, share the [second screen](#/help/second-screen) with that player over screen sharing instead.
`},{id:`faq-lost-data`,title:`Keeping your data safe`,summary:`Backups, and what to do if your heroes have gone.`,image:null,content:`
Because your data is stored in your browser, a few things can make it disappear: clearing your browsing data, using a private / incognito window, using a different browser, or some phones deleting site data for sites you haven't visited for a while.

**Before anything goes wrong**:

* Visit the [Backup](#/help/backup) page from time to time and download your heroes and sourcebooks. It only takes a moment.
* Export heroes you care about, and homebrew sourcebooks you've put work into.
* Keep your data in [Dropbox](#/help/dropbox), or if you're a Patreon supporter, use [cloud storage](#/help/cloud), which keeps your data on the server.

**If your data has gone**:

* Check you're using the same browser, on the same device, and not a private window.
* If you have a backup, import the hero files on the Heroes screen, and the sourcebook files from the **Homebrew** toolbar in the Library.
* If you used Dropbox or cloud storage, check that you're still connected under **Connections** in [Settings](#/help/settings). If you used Dropbox, your heroes and sourcebooks are also files in **Apps / Forge Steel** in your Dropbox, which you can import by hand.

Unfortunately, if there's no backup and no Dropbox or cloud copy, there's no way to get the data back - nothing is stored anywhere else.
`},{id:`faq-errors`,title:`When something goes wrong`,summary:`Errors, reporting bugs, and getting the latest version.`,image:null,content:`
**The error button**: if something goes wrong behind the scenes, a red warning button appears at the bottom right of the screen. Click it to see what happened: the **type** of error, where it happened, and any data that might help. If you report the problem, include this - it makes it much easier to fix.

**Part of the screen shows an error**: Forge Steel tries to keep a problem contained, so if one panel fails, the rest of the app still works. Try going back and opening it again.

**Reporting a bug**: click **About** at the bottom right of the screen, then follow the link for reporting a bug or suggesting a feature. Say what you were doing, what you expected, and what happened instead. If it's to do with a particular hero or piece of homebrew, attaching the exported file helps a lot. See [About and feedback](#/help/about).

**Getting the latest version**: the app updates itself. If you've heard about a new feature and can't see it, close the app (or every tab it's open in) and open it again. The version number is shown in the **About** panel.

**Something looks wrong on a printed sheet**: check the page size and orientation under **Classic View** in [Settings](#/help/settings), and your browser's print settings (margins, and "background graphics" for colour sheets).
`}]},V=class e{static isVisible=e=>e.featureFlag===void 0||_.hasFlag(e.featureFlag);static getSections=(t=!1)=>{let n=[P,x,F,L,I,R,N,M,z,B];return t?n:n.map(t=>({...t,topics:t.topics.filter(e.isVisible)})).filter(e=>e.topics.length>0)};static getTopics=(t=!1)=>e.getSections(t).flatMap(e=>e.topics);static getTopic=t=>e.getTopics().find(e=>e.id===t)??null},H=p(),U=(e,t)=>{let n=`${e.title} ${e.summary} ${e.content}`.toLowerCase();return t.toLowerCase().split(` `).filter(e=>!!e).every(e=>n.includes(e))},W=e=>{let l=n(),p=a(),{topicID:_}=f(),[x,S]=b.useState(``),C=b.useMemo(()=>V.getSections(),[]),w=C.flatMap(e=>e.topics),T=V.getTopic(_)??w[0],E=w.indexOf(T),D=E>0?w[E-1]:null,O=E<w.length-1?w[E+1]:null,k=C.map(e=>({...e,topics:e.topics.filter(e=>!x||U(e,x))})).filter(e=>e.topics.length>0),A=e=>{p.goToHelp(e),document.querySelector(`.help-topic-column`)?.scrollTo({top:0})};return H.jsx(s,{children:H.jsxs(`div`,{className:`help-page`,children:[H.jsx(r,{subheader:`Help`,children:l?null:H.jsx(i,{buttons:[{type:`control`,control:H.jsx(y,{searchTerm:x,setSearchTerm:S})}]})}),H.jsx(s,{children:H.jsxs(`div`,{className:l?`help-page-content compact`:`help-page-content`,children:[l?H.jsx(m,{className:`help-topic-select`,showSearch:{optionFilterProp:`label`},options:C.map(e=>({label:e.title,options:e.topics.map(e=>({value:e.id,label:e.title}))})),value:T.id,onChange:A}):H.jsxs(`div`,{className:`help-nav-column`,children:[k.map(e=>H.jsxs(`div`,{className:`help-nav-section`,children:[H.jsx(`div`,{className:`help-nav-section-title`,children:e.title}),e.topics.map(e=>H.jsxs(`div`,{className:e.id===T.id?`help-nav-topic selected`:`help-nav-topic`,onClick:()=>A(e.id),children:[H.jsx(`div`,{className:`help-nav-topic-title`,children:e.title}),x?H.jsx(`div`,{className:`help-nav-topic-summary`,children:e.summary}):null]},e.id))]},e.id)),k.length===0?H.jsx(g,{text:`No topics match your search`}):null]}),H.jsx(`div`,{className:`help-topic-column`,children:H.jsxs(`div`,{className:`help-topic`,children:[H.jsx(d,{level:1,children:T.title}),H.jsx(`div`,{className:`help-topic-summary`,children:T.summary}),T.image?H.jsx(`img`,{className:`help-topic-image`,src:T.image,alt:T.title}):null,H.jsx(v,{className:`help-topic-content`,text:T.content}),H.jsxs(u,{className:`help-topic-footer`,justify:`space-between`,gap:10,children:[D?H.jsx(o,{icon:H.jsx(h,{}),onClick:()=>A(D.id),children:D.title}):H.jsx(`div`,{}),O?H.jsx(o,{icon:H.jsx(c,{}),iconPlacement:`end`,onClick:()=>A(O.id),children:O.title}):H.jsx(`div`,{})]})]})})]})}),H.jsx(t,{page:`help`,hero:null,params:e.params})]})})};export{W as HelpPage};