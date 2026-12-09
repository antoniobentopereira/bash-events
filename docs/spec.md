# Spec: Bash Demo (Site, Platform and Tour)

Status: ready-for-agent

## Problem Statement

Norte Compass evaluators must picture Bash as a company that already exists in 2035, and understand within a few minutes what it does, who it is for and why it works. A founding document alone asks them to read and imagine. They need to see Bash: an institutional Site that presents the company in 2035, and a Platform they can walk through, where an organiser plans a real event with an Agent, a Guardian and verified suppliers, and the visitor makes some of the decisions themselves.

## Solution

A static Demo with two connected parts:

- **Site**: the institutional website of Bash in 2035, with a navigation bar (Home, How it works, Pricing, Our story, For agents) and an "Open Bash" button.
- **Platform**: the organiser view of Bash, reached through a minimal fake sign-in ("Sign in as Ana / Organiser"). It is event-centric: Ana's Workspace home lists her events and highlights the active one, Sofia's festa de 15 anos. Every module of the product has a place; anything not built yet shows a "coming soon" state.

Inside the Platform, a **Take the tour** button starts the **Tour**: a predefined route through the real Platform screens that tells Ana's story from her Agent's draft to the party night and its finalisation. The visitor moves it on with Next; it waits at three **Choice points** (venue, the Guardian's tip, payment mode), where the visitor decides, and at **Action points** (sign, fund, pay sinais, approve payments), where the visitor does the step themselves. The visitor's choices carry through to every later screen. The visitor can leave the Tour at any time, explore freely, and continue the Tour later.

Since stage 6, the Site presents the full Bash of 2035 (more than the Platform's one event shows), with its own coded product visuals.

Since stage 5, "View in Studio" opens the **3D Studio**: the chosen venue's **Venue twin** with the event's features placed in it, seen in 3D at night or by day, read from the same event state.

All data is fake and lives in the frontend. Ana's event, its Event features and their statuses live in one **event state** module that both the screens and the Tour change only through its actions.

## User Stories

### Site

1. As an evaluator, I want to land on a Home page that presents Bash as a company operating in 2035, so that I immediately picture it as real.
2. As an evaluator, I want a navigation bar with Home, How it works, Pricing, Our story and For agents, so that I can explore the company the way I would any real company site.
3. As an evaluator, I want a How it works page that explains the event lifecycle, so that I understand how an event goes from brief to finalisation on Bash.
4. As an evaluator, I want a Pricing page, so that I understand who pays Bash and how much.
5. As an evaluator, I want an Our story page with the 2027 to 2035 timeline, so that I understand what made Bash possible by 2035.
6. As an evaluator, I want a For agents page about the API, MCP server and mandates, so that I understand why Agents are Bash's fastest-growing customers.
7. As an evaluator, I want every Site page written in the present tense of 2035, so that the fiction holds.
8. As an evaluator, I want an "Open Bash" button visible from every Site page, so that I can enter the Platform whenever I am curious.
9. As an evaluator, I want a small, unobtrusive link back to antoniobento.me, so that I can return to the author's homepage.

### Sign-in

10. As an evaluator, I want "Open Bash" to lead to a minimal sign-in screen, so that entering the Platform feels like entering a real product.
11. As an evaluator, I want to sign in with one click as "Ana / Organiser", so that I do not need credentials for a demo.
12. As an evaluator, I want the sign-in screen to make the role clear, so that I know whose view of Bash I am about to see.

### Workspace home

13. As Ana, I want my home page to list all my events, so that I see everything I organise on Bash in one place.
14. As Ana, I want my active event (Sofia's festa de 15 anos) highlighted, so that I go straight to what matters now.
15. As Ana, I want past events ("Ana's 40th birthday (2031)", "Pedro's baptism (2033)") shown greyed out, so that Bash feels like a product I have used for years.
16. As Ana, I want a banner saying "Drafted on Bash by your Agent, please review", so that I know my Agent prepared the event and I should check its work.
17. As an evaluator, I want a small "today" date always visible in the Platform, so that I understand where we are in the story.

### Event overview

18. As Ana, I want an Event overview that shows my whole event at a glance, so that I never need a spreadsheet.
19. As Ana, I want every Event feature listed on the Event overview with its supplier, price, photo and Feature status, so that I know what is booked and what is not.
20. As Ana, I want each Event feature to be changeable from the Event overview, so that I can replace any choice my Agent made.
21. As Ana, I want Generator and Cleaning shown as "Included with venue" and already Ready, so that I see that Bash knows what the venue provides.
22. As Ana, I want a countdown to the party on the Event overview, so that I feel how much time is left.
23. As Ana, I want to see how close the event is to ready (how many features are Ready), so that I know what remains to do.
24. As Ana, I want a large Studio preview with "View in Studio", so that I can see the event before it exists.
25. As Ana, I want a Guardian card naming the person accountable for my event (Juliana Costa, my named Guardian), so that I know who answers for it.
26. As Ana, I want the Guardian card to show tips, so that I benefit from an expert's eye without asking.
27. As Ana, I want to open a chat with my Guardian from the card, so that I can ask questions in writing.
28. As Ana, I want a call button on the Guardian card for business hours, so that I can talk to a person when it matters.

### Event features and marketplace

29. As Ana, I want to click the venue and open the Marketplace on the venues that fit my event, so that I can compare options with live dates.
30. As Ana, I want each venue option to show its photo, capacity, price and what it includes, so that I choose with confidence.
31. As Ana, I want my chosen venue to replace the previous one everywhere in the Platform, so that the plan stays consistent.
32. As Ana, I want to change other Event features through the same Marketplace, so that every choice works the same way.
33. As Ana, I want to request an Event feature and sign Bash's Standard contract for that supplier type in the same step, so that booking is fast and the terms are clear.
34. As Ana, I want a requested feature to show "Awaiting confirmation", so that I know the supplier has to confirm.
35. As Ana, I want a feature whose supplier confirmed and needs no sinal to become Ready, so that I know it will show up.
36. As Ana, I want a feature whose supplier requires a sinal to show "Sinal needed" after confirmation, so that I know what I must do to reserve it.
37. As Ana, I want to pay the sinal and see the feature become Ready, so that my reservation is clear.
38. As Ana, I want to see each feature's contract, including its cancellation rule, so that I know what happens if I cancel.
39. As Ana, I want each feature's Payment status (Payment due, Up to date, Paid in full, Included) shown separately from its Feature status, so that booking and money never get confused.
40. As Ana, I want to see each supplier's payment rule (before, at the start, after, or split), so that I know when money is due.
41. As Ana, I want the event to be marked ready only when every Event feature is Ready, so that "ready" means something.

### Other modules

42. As Ana, I want a Wallet that shows my balance and the schedule of payments due, so that I trust my money is protected.
43. As Ana, I want to choose how due payments go out (Automatic, Ask me first, Pay everything now), so that I keep control of my money.
44. As Ana, I want a Guests and run sheet module with guest lists, QR check-in and a minute-by-minute run sheet, so that the party night runs smoothly.
45. As Ana, I want a Financials view with cost, committed versus paid, and budget versus actual, so that I know where my R$130k went.
46. As Ana, I want Ticketing to say it is not used for this event, so that I understand it exists without hitting a dead end.
47. As Ana, I want an Agents screen showing my connected Agent and its mandate (spending limit, what it may sign), so that I know what it can do for me.
48. As an evaluator, I want any module not built yet to show a "coming soon" state, so that I never hit a dead end.
49. As an evaluator, I want "View in Studio" to open the 3D Studio on my event (a "coming soon" state until stage 5 built it), so that the most important feature is visibly part of the product.

### Tour: controls

50. As an evaluator, I want a Take the tour button in the Platform, so that I can see Bash in action without knowing where to click.
51. As an evaluator, I want a caption box that explains each Tour step, so that I understand what is happening and why it matters.
52. As an evaluator, I want Back and Next buttons, so that I move through the Tour at my own pace.
53. As an evaluator, I want to move the Tour on with Next or the arrow keys, so that I go at my own pace. (Stage 4 removed Play.)
54. As an evaluator, I want the Tour to wait at each Choice point and Action point until I act, so that I never miss my turn.
55. As an evaluator, I want to exit the Tour at any time and keep exploring the Platform as the Tour left it, so that I can look around freely.
56. As an evaluator, I want a "Continue tour" button after I exit early, so that I can pick up where I left off.
57. As an evaluator, I want the Tour to end with "Explore Bash yourself", so that I keep using the Platform afterwards.

### Tour: Ana's story

58. As an evaluator, I want the Tour to open with a short intro clip pop-up of Ana having the idea and asking her Agent on her phone, so that I understand where the event came from.
59. As an evaluator, I want a button to replay the intro clip, so that I can watch it again.
60. As an evaluator, I want the Tour to show the Workspace home with the Agent's draft banner, so that I see the Agent-to-Bash hand-off.
61. As an evaluator, I want the Tour to walk me through the Event overview, so that I see the whole event at a glance.
62. As an evaluator, I want to be required to choose one of 3 venues at the first Choice point, so that the event becomes mine.
63. As an evaluator, I want the Guardian card to show the tip "the sound system is too big; reducing it won't hurt the experience and frees budget for decoration", with an Apply button, so that I see the human layer improving the event.
64. As an evaluator, I want Apply to let me pick a smaller sound system, so that the Guardian's advice turns into a real change.
65. As an evaluator, I want the Tour to stop at "View in Studio", so that I see that the event can be seen before it exists.
66. As an evaluator, I want to request all features and sign their contracts myself with one "Review and sign all", so that I see booking happen in one place.
67. As an evaluator, I want days to pass and suppliers to confirm, with some features becoming Ready and others Sinal needed, so that I see the real booking rules.
68. As an evaluator, I want to fund the Wallet and pay the sinais myself and see every feature become Ready, so that I see the event get fully organised.
69. As an evaluator, I want to choose the payment mode at the third Choice point, so that I decide how money leaves the Wallet.
70. As an evaluator, I want a time jump animation (days passing, sun rising and setting, the countdown reaching zero) once the event is ready, so that I feel the weeks go by.
71. As an evaluator, I want to see the party night with the run sheet, QR check-in and a live alert handled by the ops centre, so that I see Bash and the Guardian at work when it matters.
72. As an evaluator, I want to see the event finalised with final payments, ratings and the Financials summary, so that I see the whole lifecycle close.
73. As an evaluator, I want my venue, sound system and payment mode to appear in every later screen (contracts, Wallet, party night, Financials), so that my choices visibly matter.
74. As an evaluator, I want the Tour's route never to branch, so that the story is always complete whatever I choose.

### Money and Tour rules (added in the stage 2 grill)

79. As Ana, I want to deposit money into the Wallet once, for the total of my chosen features, so that every payment comes from money already protected on Bash.
80. As Ana, I want each sinal to count toward the supplier's price, so that I never pay a deposit on top of the price.
81. As Ana, I want Automatic to pay each payment silently on its due date, so that I never have to think about it.
82. As Ana, I want Ask me first to hold due payments until I approve them, so that nothing leaves the Wallet without my say.
83. As Ana, I want Pay everything now to settle every remaining payment at once, so that I am done with money before the party.
84. As Ana, I want to withdraw any amount from the Wallet at any time, picked with a slider or typed, and be warned when it would leave less than I still owe on signed contracts, so that savings (like the smaller sound system) come back to me without risking a payment by accident.
85. As Ana, I want applying the Guardian's tip to show the savings without changing any other feature, so that nothing changes that I did not choose.
86. As an evaluator, I want Back to truly undo the last Tour step, so that the screens always match the step I am on.
87. As an evaluator, I want Take the tour to always start from the Agent's draft, so that the story begins at the beginning even after I explored.
88. As an evaluator, I want to make each choice by clicking in the real Platform screen, not in the caption box, so that I use Bash as Ana would.
89. As an evaluator, I want Continue tour to work even after I changed things by hand, so that exploring never breaks the Tour.

### Design (added in the stage 3 grill)

90. As an evaluator, I want the Site and the Platform to share one wordmark, palette and type, so that they read as one company.
91. As an evaluator, I want the Site to feel like a party (bold, playful, on Bash's blue), so that I feel what Bash sells before I read about it.
92. As Ana, I want the Platform to feel calm, precise and trustworthy, so that I am comfortable leaving R$130k in it.
93. As Ana, I want the party to show only in key moments (my active event, Choice points, the party night), so that joy never gets in the way of clarity.
94. As Ana, I want every Feature status and Payment status shown as a badge with a colour, an icon and a label, so that I can read it at a glance and never rely on colour alone.
95. As Ana, I want money columns whose digits line up, so that I can compare amounts at a glance and trust them.
96. As Ana, I want one clearly highlighted main action per screen, with the others quieter beside it, so that I always know what to do next.
97. As Ana, I want the module bar to show where I am, with an icon and a label for each module, so that I never get lost.
98. As an evaluator, I want demo stand-in buttons (such as "Supplier confirms" or moving today's date) to look different from product buttons and carry a "demo" tag, so that I do not mistake them for how Bash works.
99. As an evaluator, I want the Tour's caption box and intro clip to look like a narrator, distinct from the Platform, so that I always know what is the story and what is the product.
100. As an evaluator, I want the thing I must click at a Choice point to be ringed and gently pulsing, so that I find my turn without searching.
101. As an evaluator who prefers reduced motion, I want pulses and transitions to stop, so that the Demo is comfortable for me.
102. As a keyboard user, I want a visible focus ring on everything I can click, on light and dark surfaces, so that I can use the Demo without a mouse.
103. As an evaluator, I want text to meet WCAG 2.2 AA contrast everywhere, so that everything is readable.
104. As an evaluator, I want the Bash wordmark in the Site navigation, the Platform top bar and the browser tab, so that the brand is always present.
105. As an evaluator, I want a floating pill navigation on the Site with a red "Open Bash" button, so that the way into the Platform is always obvious.
106. As an evaluator on a phone, I want the Site navigation to collapse into a menu, so that the Site still works on mobile.
107. As an evaluator, I want the Site Home to open on a bold hero ("AI PLANS. BASH MAKES IT REAL.") over an isometric stage, so that the first screen says what Bash is.
108. As Antonio, I want fonts and icons bundled with the build, so that nothing is requested from outside and nothing breaks under the subpath.

### Site landing (vision for stages 6 and 7)

109. As an evaluator, I want the Site Home hero to show a Hero world, an isometric world drawn as a blueprint (fine wireframe lines on deep navy) that cycles through the events Bash runs (backyard birthday, wedding, mid-sized corporate event, business convention, brand launch, sports tournament, ticketed concert, huge music festival), so that I see the range of Bash at a glance. *(Revised in the stage 7 grill: four scenes, see stories 276 to 279.)*
110. As an evaluator, I want each change of scene to be built by cursors (Agent cursors drop a brief, the Bash swarm builds the venue piece by piece in blueprint wireframe, and only when the whole build is done does it turn into the complete, solid scene, as a Guardian cursor gives the final tick), so that I understand "AI plans, Bash makes it real, and a human answers for it" without reading.
111. As an evaluator, I want the camera to zoom out as events grow, and the characters to shrink into crowds of dots streaming through the gates, so that I feel the scale Bash handles. *(Revised in the stage 7 grill: no characters, people are dots from the start.)*
112. As an evaluator, I want the rest of the landing to continue with smooth scroll animations and view changes, so that the story keeps flowing below the hero. *(Dropped in the stage 7 grill: no smooth scroll takeover; the stage 6 ease-in on scroll stays.)*
113. As an evaluator, I want the Site to show the Bash of 2035 in clean, contained product visuals (idealised 2035 screens coded for the Site, not Demo screenshots or frozen Demo components), so that I picture the full state-of-the-art product, not one demo event. *(Revised in the stage 6 grill.)*
114. As an evaluator, I want How it works, Pricing, Our story and For agents to keep the same fun feel while staying clean and informative, so that I can actually learn from them.

### Platform depth (added in the stage 4 grill)

Navigation and orientation

115. As Ana, I want a sidebar that groups the modules by Event phase (Plan, Book, Pay, Run, Wrap up), so that the Platform follows the life of my event.
116. As Ana, I want each Event phase in the sidebar marked done, now or later, so that I see where I am in the journey at a glance.
117. As Ana, I want the event name and the countdown at the top of the sidebar, and "All events" above them, so that I always know which event I am in and can go back to my Workspace home.
118. As Ana, I want Agents, Ticketing and my Guardian's avatar at the bottom of the sidebar, so that the tools around my event are always one click away.
119. As Ana on a phone, I want a menu button that opens the same sidebar as a sheet, so that I can still move around.
120. As Ana, I want moving between screens to feel continuous (a card growing into its page, content easing in), so that the Platform feels calm and connected.
121. As an evaluator who prefers reduced motion, I want screen changes to be instant, so that nothing moves that I did not ask for.

Event overview and Next step

122. As Ana, I want a vitals strip at the top of the Event overview (countdown, readiness, plan versus budget, Payment mode), so that the numbers that matter come first.
123. As Ana, I want a Next step card with the one action to do now, so that I always know my next move.
124. As Ana, I want the Next step to follow my event (review the draft, sign, wait for suppliers, fund, pay sinais, choose a Payment mode, approve payments, run the party, finalise, withdraw, done), so that it is always right for where I am.
125. As Ana, I want a "Looks good" button on my Agent's draft banner, so that I can tell Bash I have reviewed the draft.
126. As Ana, I want the Features list above the fold, so that I see my suppliers without scrolling.
127. As Ana, I want small info popovers on sinal, Payment rule, Payment mode and my named Guardian wherever they appear, so that I understand Bash's terms without the Tour.

Marketplace and Packages

128. As Ana, I want a Marketplace module that opens on category tiles ("Bar, 6 suppliers"), so that I feel Bash connects me to every kind of supplier.
129. As Ana, I want each category filtered to what fits my event (date, guests, area) with a line saying so ("Showing 5 of 14 venues that fit 250 guests on 21 April in the West Zone"), so that I only see options that work.
130. As Ana, I want "Show all" in each category, so that I can see the whole catalogue when I am curious.
131. As Ana, I want a category I already have to show "In your event: <supplier, Package>" at the top, so that I know what I chose.
132. As Ana, I want each supplier to offer 2 or 3 Packages side by side with what each includes, so that I choose the right size of service, not only the right supplier.
133. As Ana, I want Bash's Choice in every category to recommend one supplier and Package for my event, with a match score and a reason, so that I can trust a good default.
134. As Ana, I want my Agent's draft to use Bash's Choice everywhere except where it played safe on size, so that the draft is sensible and the Guardian still has something to catch.
135. As Ana, I want large photo cards, a venue page with a gallery, "what's included" as icon chips and capacity as a small figure, so that I choose by seeing, not by reading tables.
136. As Ana, I want technical suppliers (sound, lighting, generator, security) shown as line drawings of what I actually get at my event's scale, so that I understand what I am paying for.
137. As Ana, I want to add a supplier from the Marketplace to my event ("Add to event"), so that I can include something my Agent did not think of, such as a photo booth.
138. As Ana, I want to remove a feature I added while it is still Not booked, so that I can change my mind before signing.
139. As an evaluator, I want 12 to 15 venues and 4 to 6 suppliers in every category, so that the Marketplace feels like a real catalogue.
140. As an evaluator, I want suppliers and venues to feel like real Rio businesses (types, neighbourhoods, prices, how they sell), so that the fiction holds for someone who knows the market.

Contracts

141. As Ana, I want "Review and sign all" to show one summary of every contract (supplier and Package, price, sinal, Payment rule, cancellation) and take one signature, so that I do not sign twelve times.
142. As Ana, I want that summary headed "Prepared by Ana's agent, signed by Ana", so that I see my Agent did the work and I gave the approval.
143. As Ana, I want to sign a single contract from its contract drawer too, so that I can book one supplier on its own.
144. As Ana, I want each contract to open in a drawer with the parties, supplier and Package, price, sinal, Payment rule, cancellation, change and force majeure clauses and the signatures with dates, so that I can read exactly what I agreed to.

Wallet and money

145. As Ana, I want unbooked features to show no Payment status ("no payments yet"), so that nothing looks paid before I have booked it.
146. As Ana, I want features included with the venue to show "Included", so that I see they cost me nothing extra.
147. As Ana, I want "Up to date" to look neutral (a clock, not a check), so that a check always means money has moved.
148. As Ana, I want Wallet rows grouped by feature, one line each and expandable, with one status column, so that the payment schedule is easy to read.
149. As Ana, I want funding the Wallet to show a summary and a Pix QR that turns to "Paid", so that moving a large sum feels deliberate and safe.
150. As Ana, I want to pay all the sinais with one button, so that reserving every supplier is one step.
151. As Ana, I want Financials to say I paid no fee and how much the suppliers paid Bash in commission, so that I understand how Bash earns and that it is on my side.
152. As Ana, I want Financials to show budget versus actual by category as simple bars and committed versus paid, so that I see where my money went.
153. As Ana, I want a nota fiscal listed for every payment made, so that my paperwork is in order.
154. As Ana, I want "Export for your accountant" to download a spreadsheet file, so that I can hand my numbers to someone else.

Guests and run sheet

155. As Ana, I want a guest list of my 250 guests with RSVP status and table number, so that I know who is coming.
156. As Ana, I want to search the guest list and filter it with pills (Confirmed, Pending, Declined), so that I find anyone quickly.
157. As Ana on the party night, I want check-in progress, the run sheet with a "now" marker and the live alert as a timeline (reported, ops centre acts, solved, Ana told), so that I see the night is under control without having to act.

Agents, Guardian, Ticketing, Workspace home

158. As Ana, I want an Agents screen showing my Agent, its Mandate (spending limit, what it may sign, what always needs me) and a timeline of what it did to draft my event, so that I trust what it does for me.
159. As Ana, I want a Guardian panel that slides in from the right on any screen with a short thread with Juliana, so that I can ask her something without leaving my work.
160. As Ana, I want Call to show Juliana's hours and that the ops centre covers the night, so that I know who answers when.
161. As Ana, I want Ticketing to explain in two lines why it is not used for this private event, with a small preview, so that I understand it exists without hitting a dead end.
162. As Ana, I want my active event card to show the chosen venue's photo, the countdown and the current Event phase, so that my home tells me where things stand.
163. As Ana, I want past events with a cover photo, date, guests and total, and a "Plan it again" that says it is coming soon, so that Bash feels like a product I have used for years.

Demo stand-ins

164. As an evaluator, I want one small "Demo" control in the top bar holding "Jump to date" and "Supplier confirms" (inside the menu on phones), so that demo helpers are easy to find and never mistaken for the product.

Tour as a guide

165. As an evaluator, I want the Tour to scroll smoothly to the thing it is talking about, dim everything else and ring it, so that my eye goes straight to it.
166. As an evaluator, I want the caption to sit next to its target as a callout and glide to the next one, so that I follow one line through the screen.
167. As an evaluator on a phone, I want the caption at the bottom of the screen, so that it never covers what I need to tap.
168. As an evaluator, I want Action points (sign, fund, pay sinais, approve payments) to say "Your turn" and wait for me to do the step, so that I do what Ana does.
169. As an evaluator, I want a short confirmation after I act ("Venue chosen: ...") and the Tour to move on by itself, so that I am never left wondering whether it worked.
170. As an evaluator, I want to move with the arrow keys as well as Next and Back, so that the Tour is quick to drive from the keyboard.
171. As an evaluator, I want the Tour's step 3 to point at the Next step card and the sidebar's phases, so that I learn how to find my way after the Tour.
172. As an evaluator, I want a time jump overlay (the date running from 14 March to 21 April, a sun and moon arc, the countdown dropping to zero), so that I feel the weeks go by.
173. As an evaluator who chose Ask me first, I want the time jump to pause for me to approve payments, so that I see my choice matter.
174. As an evaluator, I want to skip the time jump, and to see it instantly with reduced motion, so that it never holds me up.

Content and visuals

175. As an evaluator, I want every photo to be sharp, unstretched, unwatermarked and in one warm colour grade, so that the Platform looks like a finished product.
176. As Antonio, I want every picture bundled with the build, compressed and small, so that nothing loads from outside and the Demo stays fast.
177. As Antonio, I want the design work done with Impeccable throughout (shape, build, critique, audit, polish), so that every new screen meets the same design bar as stage 3.

Release 4b findings (added in the 4b grill, from the release 4a critique)

178. As Ana, I want exactly one Event phase marked now, the one my Next step belongs to, so that the sidebar and the Next step card never disagree.
179. As Ana, I want an Event phase marked done once I have nothing left to do in it, even while scheduled payments still go out on their own, so that the sidebar shows where I am rather than what the bank still has to do.
180. As Ana paying sinais, I want the sidebar to say Pay is now, so that the phase matches the Wallet I am working in.
181. As Ana on party night, I want only Run marked now, so that the sidebar does not tell me to pay while my party is on.
182. As Ana under Ask me first, I want the sidebar to return to Pay when a payment needs my approval, so that I see I have something to do there.
183. As Ana, I want the sign-all summary to tell me when Juliana's tip is still open and what signing now books instead, so that I do not lose a saving without knowing.
184. As Ana, I want "See the tip first" in the sign-all summary to open the Guardian panel on the tip, so that I can apply it before I sign.
185. As Ana, I want the Guardian card to say calmly that I kept my choice once Sound is booked without the tip ("You kept the Large system. Sound is booked."), so that it never reads as a reproach.
186. As Ana, I want Juliana's tip to show in both the Guardian card and the Guardian panel with the same status, so that the two never contradict each other.
187. As Ana, I want the Event overview's Features rows to show status only, with no booking buttons or repeated fund links, so that the overview reads at a glance.
188. As Ana, I want a feature's name on the Event overview to open its contract drawer, so that I can read it and act on that one feature.
189. As Ana, I want a Not booked feature's drawer to show the unsigned Standard contract with "Sign this contract", so that I can book one supplier on its own after reading what I sign.
190. As Ana, I want a Sinal needed feature's drawer to offer "Pay sinal", or "Fund the Wallet first" when the Wallet cannot cover it, so that I can make one feature Ready on its own.
191. As Ana, I want to change a feature's supplier from the Event overview through the Marketplace, as before, so that choosing stays separate from signing.
192. As an evaluator, I want the Tour to end on Financials with "You paid no fee. Suppliers paid Bash R$X in commission", so that the last thing I read is how Bash makes money.
193. As an evaluator, I want a closing card after the last step with the party in numbers (250 guests, 14 suppliers paid, how far under budget, ratings given), so that the story ends on the party, not on a ledger.
194. As an evaluator, I want the closing card to suggest three things to try (take the tour again and choose differently, talk to Juliana in the Guardian panel, see what Ana's agent did in Agents), so that I know where to go next.
195. As an evaluator, I want the closing card to offer "Explore Bash yourself" and "Back to the Site", so that I choose how to leave the Tour.
196. As Ana, I want the sidebar's Now marker to look different from the page I am on, so that I never confuse where I am in the event with where I am in the Platform.

Release 4c (added in the 4c grill)

197. As an evaluator, I want a step with no single target (the narration, the closing card) to show its caption centred with no spotlight, so that the guide never points at nothing.
198. As an evaluator, I want the Tour's screen changes to ease like a click does, so that the callout's glide and the new screen feel like one motion.
199. As an evaluator, I want the caption never to cover what it points at or what has focus, on a laptop or a phone, so that I can always do my turn.
200. As an evaluator who chose Ask me first, I want the time jump to stop on 14 April and again on the morning of 21 April, so that I approve each week's payments on the day they fall due.
201. As an evaluator, I want the payments at a stop to read as due today, never as overdue, so that Ask me first looks like care, not neglect.
202. As an evaluator who chose Automatic or Pay everything now, I want the time jump to run without stopping, so that my choice shows by what does not happen.
203. As a keyboard or screen reader user, I want the intro clip and the time jump to take focus, announce what changes and give it back, so that I am never lost behind an overlay.
204. As an evaluator, I want "Start over" in the Demo control, so that I can return to the Agent's draft without reloading.
205. As an evaluator, I want "Party day" disabled until something is booked, with the reason, so that I never jump to a party with nothing planned.
206. As an evaluator, I want "Take the tour" to ask before it replaces what I did by hand, so that I never lose my progress by surprise.
207. As an evaluator, I want the Demo control disabled during the Tour, with a note, so that the Tour and I never pull the event in two directions.
208. As a screen reader user, I want each screen to have its own title and to hear when the screen changes, so that I know where I am.
209. As a keyboard user, I want to scroll wide tables with the keyboard and hear each table's caption, so that tables are usable without a mouse.
210. As an evaluator on a touch screen, I want every small control (info buttons, Sign out, the back link) to be easy to hit, so that I do not miss taps.
211. As Ana, I want the Platform to speak to me as "you", with my full name only where a contract needs it, so that it reads as one voice.
212. As Ana, I want each past event to show a photo of that party, so that my history feels like mine rather than a catalogue.
213. As an evaluator, I want the remaining critique polish (supplier page heroes, category tiles, package borders, Features links, Financials labels, phone tables, the category callout, unknown categories), so that the Platform looks finished.

3D Studio (added in the stage 5 grill)

214. As Ana, I want "View in Studio" to open my event in 3D in the venue I chose, so that I see the party before it exists.
215. As an evaluator, I want whichever of the 5 venues that fit I pick in the Tour to have a Venue twin, so that the 3D Studio always works on the Tour's route.
216. As an evaluator, I want each Venue twin to be recognisable from its description (Casa Amendoeira's glass roof and lawn, Terraço da Lagoa's deck and pool by the sea, Galpão Recreio's brick warehouse and mezzanine, Sítio das Bromélias' covered hall among trees on a slope, Centro de Eventos Atlântico's plain hall on a business-centre floor), so that the venues feel different, not one box renamed.
217. As Ana, I want the 3D Studio to look like a clean architectural model (matte white volumes, flat Bash colours, soft light), so that it reads as a plan I can trust.
218. As Ana, I want the scene to show my event's features: 25 round tables of 10, the dance floor, the DJ booth, the speakers, the bar, the buffet, the cake table, the light rigs and the decoration, so that I see what I am paying for in place.
219. As an evaluator, I want the speakers to be visibly smaller when I took the Guardian's tip (the Small system) than with the Large system, so that my choice at step 5 shows in 3D.
220. As Ana, I want the decoration to use the colours of Sofia's moodboard, so that the 3D matches what we imagined.
221. As Ana, I want every feature in my plan to appear whatever its Feature status, so that the Studio shows the plan, not only what is booked.
222. As Ana, I want features that have no 3D object (Photographer, Security, Ceremonialist, an added photo booth) listed beside the scene as "not in 3D", so that nothing in my plan silently disappears.
223. As Ana, I want a feature I remove or add to leave or join the scene, so that the Studio always matches my plan.
224. As Ana, I want simple people tokens, one per confirmed guest, seated at the tables by day and partly on the dance floor at night, so that I feel how full the room will be.
225. As Ana, I want a "People" toggle to hide the tokens, so that I can see the layout clearly.
226. As Ana, I want to orbit, zoom and pan the camera, so that I can look at the venue from any side.
227. As Ana, I want three preset views (Overview, From the entrance at guest eye height, Dance floor), so that I get the important views in one click.
228. As Ana, I want a Day / Night toggle, so that I see the venue both in daylight and as the party.
229. As an evaluator, I want the Studio to open on the Overview at Night with people shown, so that the first thing I see is the party.
230. As Ana at night, I want the light rigs to cycle slowly through Bash's party colours and the dance floor to glow, so that the scene feels like a party; with reduced motion, the lights hold still.
231. As Ana, I want to click an object, or its row in the "Your features" list, to highlight it and see its feature, supplier and Package and Feature status, so that I know what each thing in the room is.
232. As Ana, I want "Open contract" on a selected object to open that feature's contract drawer, so that I can go from seeing to booking.
233. As an evaluator, I want an "Infrastructure" toggle shown as coming soon, so that I see Bash also checks power, exits and capacity, without a dead end.
234. As Ana, I want Sofia's moodboard and the three decoration concepts in a collapsible Moodboard item beside the scene, so that the inspiration stays next to the 3D.
235. As Ana, I want the 3D Studio inside the Platform with the sidebar still there, so that I always know where I am.
236. As Ana, when my venue has no Venue twin, I want a line saying it hasn't been scanned for the 3D Studio yet, my features listed, the Moodboard, and a link to venues with a Venue twin, so that I never hit a dead end.
237. As a keyboard or screen reader user, I want the "Your features" list, the views and the toggles to work as plain buttons and the canvas to have a label, so that the Studio is usable without a mouse or without seeing it.
238. As an evaluator whose browser cannot show 3D, I want a line saying so with the list and the Moodboard still shown, so that I never face a blank box.
239. As an evaluator on a phone, I want the canvas first and the list below, orbiting by touch, so that the Studio is usable on mobile.
240. As an evaluator, I want Tour step 6 to show my venue in 3D, with my sound system, one slow camera orbit and a caption naming the venue, so that I see the event before it exists (closes critique F10).
241. As Ana, I want the Studio preview card to name my venue and show it ("Casa Amendoeira in 3D, with 9 of your 14 features", with a still picture), so that I know what the Studio will show.
242. As Antonio, I want the 3D code to load only when the Studio opens, so that the rest of the Platform stays fast.

### Site pages (added in the stage 6 grill)

243. As an evaluator, I want every Site page to describe the full Bash of 2035, more than the Platform's one event shows, so that I see the whole company; the Platform stays Ana's event, with its existing "coming soon" states for the rest.
244. As an evaluator, I want a discreet line in the footer of every page saying Bash is a fictional company imagined for 2035, a case study by Antonio Bento for Norte Ventures Compass, so that nobody mistakes it for a real company while the fiction holds everywhere else.
245. As an evaluator, I want Bash's 2035 figures stated as present-day facts, so that the Site reads like a real company's site.
246. As an evaluator, I want real-world evidence (Abrape, Cvent, The Knot and the like) only on Our story, cited, as "the 2027 problem", so that the fiction and the facts stay apart.
247. As an evaluator, I want a "Take the tour" button beside "Open Bash" in the Home hero, the closing band and the footer, which signs in as Ana and starts the Tour, so that I reach the guided path in one click.
248. As an evaluator, I want sections to ease in gently as I scroll, and to appear instantly under reduced motion, so that the Site feels alive without getting in my way.
249. As an evaluator, I want the Home hero, then an arched paper card that states the problem in one line and gives three beats (AI plans, Bash makes it real, a person answers for it), so that I get the thesis in seconds.
250. *(Revised by 337: the film is now a 75 s launch film.)* As an evaluator, I want a film band on Home with Bash's 90 second brand film (play on demand, poster first), so that I can watch the company's story; until the file exists, a styled "film coming soon" poster, never a broken player.
251. As an evaluator, I want "AI plans. Bash makes it real." in huge type on its own night blue band, with "And a person answers for it." below, so that the brand line sticks.
252. As an evaluator, I want Home bands on the agent drafting the event, the 3D Studio, money that waits for the work and the person who answers for it, each with one product visual, so that I see the four things Bash does differently.
253. As an evaluator, I want the Home 3D Studio band to look like a state-of-the-art professional tool (a photoreal render of a venue ready for a party, with measurements, a circuit's amps, sound coverage, crowd flow and a layers panel over it), so that "see it before you pay" is believable.
254. As an evaluator, I want a "Who uses Bash" band with Ana, Lucas, Fernanda, Marcos and the convention promoter, each with its scale, so that I see Bash serves events of every size.
255. As an evaluator, I want a short band of Bash's numbers in 2035, so that I see the company's scale.
256. As an evaluator, I want Home to end on the page's one red band with "Open Bash" and "Take the tour", so that I know what to do next.
257. As an evaluator, I want the Site's visuals to show a range of events (Ana's 15 anos, a wedding, a company offsite, a ticketed party, a tennis tournament, a convention), so that I believe Bash enters by size, not type.
258. As an evaluator, I want How it works organised by the five Event phases (Plan, Book, Pay, Run, Wrap up), with what the agent, the Guardian and the suppliers do in each, so that the page matches the Platform's sidebar.
259. As an evaluator, I want the Plan band to show brief from anything, date intelligence, the photoreal 3D Studio, feasibility checks (power, exits, capacity, floor load, sound coverage and a neighbour-noise check) and crowd flow simulation, so that I see planning in 2035.
260. As an evaluator, I want the Book band to show agent-to-agent negotiation within the Mandate, the requirements graph (suppliers checked against each other and the venue) and one signature in plain language with change orders that cascade, so that I see booking without WhatsApp.
261. As an evaluator, I want the Pay band to show the protected wallet, chip in (family and friends add money by link) and insurance at checkout, so that I see money that waits for the work.
262. As an evaluator, I want the Run band to show the live run sheet with live supplier arrival, the 24/7 ops centre with replacements, the guest concierge and QR check-in, so that I see the night covered.
263. As an evaluator, I want the Wrap up band to show proof of delivery with protected disputes, ratings that can't be faked, plan it again and Event memory, so that I see how an event closes and feeds the next one.
264. As an evaluator, I want a closing suppliers band on How it works (calendar sync, price rules, quote assistant, scans and a verified badge, crew scheduling, advances, a shared gear pool), so that I see Bash has two sides.
265. As an evaluator, I want Pricing to show the three Bash plans (Personal free, Business from R$1,500 a month, Enterprise custom) as cards, so that I see who pays what.
266. As an evaluator, I want a "How Bash earns" band that is open about the supplier commission inside prices (12%, 10% verified or high volume, about 5% on a supplier's own repeat clients) and the 0 to 5% ticket fee, so that I trust the model.
267. As an evaluator, I want a worked example with Ana's party (no fee for Ana, the commission suppliers paid Bash), supplier pricing and a short FAQ on Pricing, so that the numbers are concrete.
268. As an evaluator, I want Our story to open with why Bash exists (the WhatsApp and Pix-on-trust world of 2027, with cited real-world evidence), so that I understand the problem it solved.
269. As an evaluator, I want a vertical timeline from January 2027 to 2035 with about 40 milestones (month, tag, one line), the year staying in view as I scroll, and big moments marked by coded objects, so that I believe the path to 2035.
270. As an evaluator, I want Our story to end with Bash in 2035 in numbers and its six principles, so that I see what it became and what it stands for.
271. As an evaluator, I want For agents to read like a developer landing page: a hero line, a static example MCP session clearly marked as an example (an agent searches venues, places a request and signs within its Mandate), the capabilities, Mandates and machine-readable Venue twins, so that I understand why agents are Bash's fastest-growing customers.
272. As an evaluator, I want "Read the docs" and "Get an API key" to open a coming-soon note, so that nothing is a dead end.
273. As an evaluator, I want a real Site footer (wordmark, the five pages, Open Bash, Take the tour, the cities Bash runs in, the fiction note, the link back to antoniobento.me), so that the Site feels complete.
274. As Antonio, I want all Site copy drafted in one copy doc that I review before any page is built, so that the words are right before the code.
275. As Antonio, I want the Site built almost entirely in HTML, CSS and JS, with very few AI images, so that it is fast to make and does not depend on image tools.

### Hero world (added in the stage 7 grill)

276. As an evaluator, I want the Home hero's world to cycle through four events that grow in scale (a festa de 15 for 250 guests in Rio, a wedding for 150 in Santa Teresa, an amateur tennis open with 1,200 a day in Rio, a convention with 10,000 a day in São Paulo), so that I see that the same Bash runs a party and a convention.
277. As an evaluator, I want each scene to start with one or two Agent cursors dropping a brief, labelled only by their role (suppliers, finance), each role in its own colour (suppliers, finance, the Bash swarm and the Guardian all differ), so that I see outside agents bringing the work to Bash without a story to read.
278. As an evaluator, I want the red Bash swarm, labelled "Bash" once, to build the venue piece by piece in blueprint wireframe (for the festa de 15: hall, dance floor, DJ stage, round tables, bar, cake table, light rig), so that I see Bash making the plan real.
279. As an evaluator, I want a Guardian cursor carrying the Guardian's name (Juliana, Beatriz, Marina, the Enterprise team) to give the final tick, so that I see a person answers for every event.
280. As an evaluator, I want the scene to turn solid at the tick, in the 3D Studio's massing-model style (matte paper-white volumes, flat Bash palette accents, soft shading on the isometric faces, on the navy ground), so that the hero promises what the 3D Studio delivers. *(Revised in stage 8: see story 292.)*
281. As an evaluator, I want people to appear only as dots that stream through the gates and fill the floor once the scene is solid, so that the world feels alive and elegant, never gamified.
282. As an evaluator, I want each finished scene to fade back to wireframe and clear while the camera pulls back for the next, bigger event (the floor grows, the dots get smaller and denser), and the convention to fade softly back into the festa de 15, so that the loop reads as one growing story.
283. As an evaluator, I want a small mist caption at the top right of the world naming the event (for example "Festa de 15 · 250 guests · Rio") with a second line that follows the beats ("Brief from Ana's agents", "Bash is booking 14 suppliers", "Checked by Juliana · Guardian", "Confirmed"), so that I know what I am watching.
284. As an evaluator, I want each scene to take about 10 to 12 seconds and the loop to keep playing by itself, so that I get the whole idea in under a minute without touching anything. *(Revised in stage 8: see story 302.)*
285. As an evaluator, I want the world to pause when the hero is off screen or the tab is hidden, so that it costs nothing while I read the rest of the page.
286. As an evaluator who prefers reduced motion, I want one finished, solid scene that does not move, so that I still see the idea without animation.
287. As an evaluator on a phone, I want the same scenes running above the headline with a lighter swarm, so that the hero works on mobile too.
288. As an evaluator, I want the hero headline, lead and buttons to stay readable and clickable over the world, so that the motion never gets in the way of Open Bash and Take the tour.
289. As Antonio, I want the Hero world code to load only on the Site Home, so that the Platform and the other Site pages stay fast.
290. As Antonio, I want to review the feel of the first scene's full cycle before the other three are drawn, so that we fix the motion once, not four times.
291. As Antonio, I want more scenes to be addable later from the same parts (a scene is its pieces, its cast and its caption), so that the world can grow without a rewrite.

### Polish and publish (added in the stage 8 grill)

*Hero 2.0*

292. As an evaluator, I want each finished Hero world scene to look like the actual event, a detailed diorama rather than pastel blocks, so that I believe Bash really builds these events. (Revises 280.)
293. As an evaluator, I want real materials in each scene (a court surface with its lines, grass, a wooden dance floor, carpet, tablecloths), so that I recognise each place at a glance.
294. As an evaluator, I want props that make each event specific (striped food-stall awnings and menu boards, grandstand seat rows, string lights, a DJ booth, the cake, a flower arch, banners and signs), so that every scene tells its own story.
295. As an evaluator, I want a richer palette than the stage 7 pastels, still Bash's own, so that the finished scene feels like a night out and not a model kit.
296. As an evaluator, I want some props to move (moving-head lights sweeping over the festa de 15's dance floor and the convention's main stage), so that the finished event feels alive.
297. As an evaluator, I want to see dots dancing under the lights and the cake moment at the festa de 15, so that the first scene feels like a party.
298. As an evaluator, I want two dots to walk down the aisle while the seated rows turn at the wedding, so that I read it as a ceremony.
299. As an evaluator, I want two player dots to rally with micro rackets and a ball at the tennis open while the grandstand crowd follows the ball and dots queue at the food stalls, so that I smile and remember it.
300. As an evaluator, I want stage lights sweeping and crowds flowing between the halls at the convention, with a queue at artist alley, so that I feel the scale of 10,000 a day.
301. As an evaluator, I want every person in the Hero world, players included, to stay a dot, so that the world keeps one clean language.
302. As an evaluator, I want each finished event to play out for about 4 to 5 seconds more before the scene clears (about 15 to 17 s per scene, about 65 s per loop), so that I have time to see its moment. (Revises 284.)
303. As an evaluator, I want a small pause / play button by the caption, so that I can stop a loop this long (WCAG 2.2.2; critique F3).
304. As an evaluator, I want the Guardian beat line ("Checked by ... · Guardian") held long enough to read, so that I never miss who answers for the event (critique F2).
305. As an evaluator on a phone or tablet, I want the caption on its own row, not over the scene, so that both stay readable (critique F7).
306. As an evaluator who prefers reduced motion, I want one finished scene in the new diorama look, still, so that I see the 2.0 world without motion.
307. As an evaluator, I want the Home page to show its text and buttons before any heavier Hero world part loads, so that the richer hero never slows my first look.
308. As Antonio, I want to judge the 2.0 look on the tennis scene first, its hardest case, before the other three scenes are redrawn, so that we settle the look once.

*Visual review*

309. As Antonio, I want one full visual critique of the Site, the Platform, the Tour and the 3D Studio, with findings I can pick from, so that everything an evaluator may see is as good as it can be.
310. As an evaluator, I want the fixes Antonio picked to be live within days, so that whenever I open the link I see the best version.

*Founding memo*

311. As an evaluator, I want a "Founding memo" item at the end of the Site's navigation bar, so that I can read the thinking behind Bash from any page.
312. As an evaluator, I want the memo to open on a full-screen night blue cover (the neon wordmark, "The founding memo", "Rio de Janeiro · January 2027", a one-line promise, a Hero world blueprint building in behind it), so that it feels like an important document from the first second.
313. As an evaluator, I want the memo written by Bash's founders in January 2027 and published by Bash in 2035, so that it stays inside the Site's story while showing the real reasoning.
314. As an evaluator, I want a 2-minute summary at the top, so that I get the case even if I read nothing else.
315. As an evaluator, I want a side table of contents that shows where I am, so that I can skim and jump to what interests me in a 20 to 25 minute read.
316. As an evaluator, I want the thesis stated plainly (why every event will be planned by agents, and why someone must still answer for it), so that I can judge the bet itself.
317. As an evaluator, I want the problem with evidence and the market with its size and segments, so that I see the opportunity is large and real.
318. As an evaluator, I want to understand how Bash's AI works (agents arriving through the API and MCP, the planner, matching to verified supply, the Mandate's limits), so that I see the product is more than a marketplace.
319. As an evaluator, I want to know how Bash wins and keeps its venues and suppliers (verification, the Standard contract, guaranteed payment, ratings, the scan team that builds Venue twins), so that I believe the supply side.
320. As an evaluator, I want a section on the Guardians (who they are, why they matter, how they scale, with figures), so that I understand the human layer that makes Bash trustworthy.
321. As an evaluator, I want the money explained (the Wallet, sinais, escrow and payouts, the Bash plans, the Supplier commission, unit economics), so that I see how Bash makes money and how it grows.
322. As an evaluator, I want regulation and trust covered (LGPD, payments licensing, AI rules), so that I see the founders know where the hard edges are.
323. As an evaluator, I want to see Bash's partners, real companies named for what they bring, plus a few partners that only exist in 2035, so that I see the market was researched.
324. As an evaluator, I want audience response for business events (reading how a room reacts to a presentation) presented as opt-in and in aggregate only, with no one identified and no images kept, so that a sensitive feature reads as a trust point.
325. As an evaluator, I want the competitive landscape, the flywheel and moats, the go-to-market, the team and how it scales, the risks and the roadmap from 2027 to 2035, so that I can judge the whole business.
326. As an evaluator, I want visuals drawn in the Site's style (market sizing, the money flow, the event lifecycle, the flywheel, the roadmap), so that the memo is quick to grasp and impressive to look at.
327. As an evaluator, I want a full "Bash in 2035" part after the memo (the market then, how agents changed buying, the business model and where Bash stands), so that I understand the core of the business and its market in 2035.
328. As an evaluator, I want a "Download PDF" button that downloads a real PDF of the memo with the cover as its first page, so that I can keep it, print it or forward it.
329. As an evaluator, I want the memo and its PDF to carry the Site's fiction line (a fictional company, a case study by Antonio Bento for Norte Ventures Compass), so that no one mistakes it for a real company's claims.
330. As an evaluator, I want the memo's main ideas to match what the Platform and the Site show, so that the story holds wherever I look.

*Finish*

331. As an evaluator, I want the Demo free of accessibility blockers, console errors and slow first loads, so that nothing distracts from the idea.
332. As an evaluator on a phone, I want every Site page to work and the Platform, Tour and 3D Studio to have no blockers, so that a quick look on mobile does not break.
333. As Antonio, I want every finding deferred from earlier critiques either fixed or closed as won't fix in writing, so that nothing is left half-open.
334. As Antonio, I want the link to show a title, a one-line description and an image when pasted into WhatsApp, LinkedIn or a form, so that it looks professional when shared.
335. As Antonio, I want a connection note for the mysite session, so that my personal site and the Demo stay in step after this project ends.
336. As Antonio, I want each piece of stage 8 released as soon as it is done, so that evaluators who open the link any day see the latest work.

### Film 2.0 (added in the stage 10 grill)

*The film on the Site*

337. As an evaluator, I want the film band on Home to play a new 75 second launch film, so that I see Bash presented with the energy of a real product launch. (Revises 250's 90 second brand film.)
338. As an evaluator, I want the film to look like the Site I just scrolled (night blue, the blueprint turning into the diorama, the cursors, the Platform's own screens, the neon wordmark), so that the film and the product read as one brand.
339. As an evaluator, I want the film to show the product at speed (many screens, transitions and visuals), so that it feels like a launch, not a tutorial.
340. As an evaluator, I want the film to open on Ana's party problem and close on Ana's party complete, so that a story frames the showcase.
341. As an evaluator, I want the middle of the film to show Bash's capabilities across every size of event (a festa de 15, a wedding, a tennis open, a convention), so that I understand Bash works at any scale.
342. As an evaluator, I want to see Agents bring a brief to Bash and agents arrive at scale, so that I get the agent-first thesis in seconds.
343. As an evaluator, I want to see the swarm plan and build an event, and the 3D Studio show it before it exists, so that I see what Bash's planning does.
344. As an evaluator, I want to see verified venues and suppliers, standard contracts and money waiting in the Wallet until the work is done, so that I see why both sides trust Bash.
345. As an evaluator, I want to see a Guardian catch a problem and hold the event together, so that I remember that every event has a person who answers for it.
346. As an evaluator, I want people shown as stylised, faceless figures that move like real crowds, so that the events feel alive without uncanny faces. *(Revised 2026-12-09: was dots, as in the Hero world.)*
346a. As an evaluator, I want every event world in the film to look real (real materials, real light, a film camera, things moving as in life), better than the Site's Hero world, so that I believe these events happen.
347. As an evaluator, I want every shot to move and hand over to the next without a hard break, so that the film feels crafted and continuous.
348. As an evaluator, I want the cuts to land on the music, with the biggest reveals on its drops, so that the film has rhythm.
349. As an evaluator, I want a voice-over that carries the story in the quieter parts of the music, so that I follow it without reading every line.
350. As an evaluator, I want on-screen type that is short and held long enough to read, so that the film also works with the sound off.
351. As an evaluator, I want sound effects that match what moves (ticks, clicks, whooshes, the Guardian's ring, sparklers), so that the motion feels physical.
352. As an evaluator who is deaf or hard of hearing, I want English captions of the voice-over, so that I get the whole story.
353. As an evaluator, I want short real event moments where a coded scene becomes real, if they can be made for free, so that the 2035 world feels tangible.
354. As an evaluator, I want the film to load only when I press play, behind a poster taken from the new film, so that Home stays fast.
355. As an evaluator, I want the film band's title to state the film's real length, so that nothing on the Site is out of date.

*Making it*

356. As Antonio, I want the film to use my own music track, so that it sounds the way I want (jazz-house with prominent bass riffs).
357. As Antonio, I want a creative research step before any storyboard, looking at today's best launch films, so that the film's direction is deliberate and current.
358. As Antonio, I want three treatments to choose from, so that I pick the direction.
359. As Antonio, I want to approve a storyboard (one key frame per shot) and the voice-over script before the film is built, so that nothing is built on the wrong idea.
360. As Antonio, I want to pick the voice from a short audition, so that the voice fits Bash.
361. As Antonio, I want the film made with free tools only, never spending credits or paying for a service, so that it costs me nothing.
362. As Antonio, I want the reference frames grabbed during research kept out of the public repo and deleted after I choose, so that other companies' work is not published.
363. As Antonio, I want the film's project kept apart from the Site's code, so that the Site's build and tests are untouched by it.
364. As Antonio, I want the new film released like every other release (synced into mysite, committed from mysite), so that the process does not change.

### Hosting and quality

75. As Antonio, I want the Demo to be static files with relative paths and hash routes, so that it works under antoniobento.me/<slug>/.
76. As Antonio, I want no server and nothing that could bill me, so that the Demo costs nothing to host.
77. As Antonio, I want no secrets in the public repo, so that publishing it is safe.
78. As Antonio, I want the 3D Studio to be addable later without reworking the Platform, so that stage 5 is not blocked by earlier choices.

## Implementation Decisions

- **Two parts, one product.** The Site and the Platform are one static build. The Site's "Open Bash" leads to the sign-in screen, which opens the organiser view of the Platform. Client-side routes are hash routes so the build works under a subpath. The stack is Vite + React + TypeScript (ADR 0001).
- **Event state module (the one deep module).** One frontend module (ADR 0002) owns all of Ana's fake data and its rules: Event features (category, chosen supplier, Feature status, Payment status, payment rule, whether a sinal and a contract are required, "Included with venue"), the venue alternatives, the visitor's choices (venue, sound system, payment mode), the Platform's "today" date and whether the event is ready. Screens read from it; screens and the Tour change it only through its actions.
- **Event state actions.** Choose supplier for a feature; request feature (signs the Standard contract); supplier confirms; fund Wallet; pay sinal; apply Guardian tip (chooses the smaller sound Package); choose Payment mode; advance time to a date; approve payments (Ask me first); settle payments due; finalise event; withdraw. Derived values: event ready (every feature Ready), features Ready count, countdown, payments due, plan total, savings against the budget, Wallet balance.
- **State lifetime.** The event state lives in memory only: a reload starts again from the Agent's draft.
- **Payment rules.** Each supplier has one Payment rule. Before: everything due at T−7 (14 April). At the start: due on the party day (21 April). After: due the day after (22 April). Split: 50% at T−7 and 50% the day after. Where a supplier requires a sinal, it is 30% of the price, paid at booking, and counts toward the first payment due. All amounts and percentages are data, not rules, and can change.
- **Wallet.** Ana funds the Wallet with one deposit of the plan total (Tour step 9, before paying the sinais). Every payment draws from the balance. Ana can withdraw any amount at any time, up to the whole balance (a slider and an amount field in step); the Wallet shows where the free money ends (balance minus Still to pay on signed contracts) and warns, in peach, when a withdrawal crosses it. Payments the Wallet cannot cover wait until she funds it again, and funding tops back up what was withdrawn (decided after ticket 17).
- **Payment modes.** Automatic pays each payment when time reaches its due date. Ask me first keeps due payments as Payment due until Ana approves them; in the Tour the time jump pauses for "Approve payments" on each date payments fall due (14 April, a week before the party, and the morning of 21 April; release 4c). Pay everything now settles every remaining payment as soon as it is chosen.
- **Guardian's tip.** Applying it and picking the smaller sound system only lowers the plan total; the savings show against the budget. No other Event feature changes.
- **Feature status machine.** Not booked → Awaiting confirmation (on request) → Ready (on confirmation, if no sinal) or Sinal needed (on confirmation, if sinal required) → Ready (on paying the sinal). "Included with venue" features start Ready. There are no timed holds. Payment status (Payment due, Up to date, Paid in full, Included) is separate, applies from the request on, and follows each supplier's payment rule and the chosen payment mode.
- **Tour as a script of event state actions.** The Tour is a fixed list of steps. Each step names the Platform screen to show, the caption text, the event state actions it applies, and whether it is a Choice point. The route never branches; Choice points record the visitor's choice in the event state, and later steps read it. Exiting the Tour keeps the event state; "Continue tour" resumes from the current step.
- **Tour controls.** Take the tour always resets the event state to the Agent's draft and starts at step 1; the button lives in the Platform's top bar and becomes Continue tour after an early exit. Back rebuilds the state by replaying the script from the Agent's draft up to the previous step, reusing the choices already made (changes made outside the Tour are lost). There is no Play (removed in stage 4): the visitor moves on with Next or the right arrow key, and back with Back or the left arrow key. At a Choice point or Action point, Next is disabled and the visitor acts in the real Platform screen (the Marketplace, the Guardian card's Apply, the Wallet's Payment mode picker; Review and sign all, Fund, Pay sinais, Approve payments); that action records itself, a short confirmation shows (about 0.6 s) and the Tour moves on. Tour actions skip anything already done (a feature already requested is not requested again), so the script never fails after manual changes.
- **Tour dates.** The Tour opens on Wednesday 7 March 2035; suppliers confirm on Wednesday 14 March; the time jump reaches the party, Saturday 21 April 20:00; finalise is Sunday 22 April.
- **Routing.** React Router in hash mode, so every screen has a `#/...` address that works under a subpath.
- **Tour route (14 steps since stage 4).** (1) Intro clip; (2) Workspace home with the Agent's draft banner (narration); (3) Event overview, pointing at the Next step card and the sidebar's Event phases; (4) Choice point: venue (forced, from the venues that fit; it also ends "Review your Agent's draft"); (5) Choice point: Guardian's tip (Apply switches Sound to the supplier's smaller Package in one press; release 4b polish); (6) View in Studio: the 3D Studio on the chosen venue at night (narration, one slow orbit; stage 5); (7) Action point: Review and sign all; (8) days pass and suppliers confirm; (9) Action point: fund the Wallet (Pix summary); (10) Action point: pay sinais (one button); (11) Choice point: payment mode; (12) time jump to the party night; under Ask me first it pauses for an Approve payments Action point on each due date (14 April, then the morning of 21 April); (13) party night (run sheet, QR check-in, live alert handled by the ops centre); (14) finalise (final payments, ratings, Financials), then a closing card with the party in numbers, three things to try, "Explore Bash yourself" and "Back to the Site".
- **Ana's event data.** Sofia's festa de 15 anos; 250 guests; Barra da Tijuca; budget R$130k; Saturday 21 April 2035, 20:00 to 03:00; the Tour opens on Wednesday 7 March 2035. Organiser: Ana Ribeiro. Guardian: Juliana Costa, Ana's named Guardian (Personal plan, event above about R$50k), with the ops centre on the party night. Event features: Venue (chosen from the venues that fit), Buffet, Bar, DJ 1, DJ 2, Sound (the one the Guardian flags), Lighting, Decoration, Cake and sweets, Photographer, Security (3 people), Ceremonialist, Generator and Cleaning (both Included with venue). Past events: "Ana's 40th birthday (2031)", "Pedro's baptism (2033)". Supplier names, Packages, prices and photos come from the stage 4 research (see "Platform depth (stage 4)").
- **Platform screens.** Every module has a place: Workspace home, Event overview, venue and supplier marketplace, 3D Studio, contracts, Wallet, Guests and run sheet, Financials, Ticketing (not used for this event), Agents (Mandate), Guardian panel. Layout and navigation are decided in stage 4 (a sidebar grouped by Event phase).
- **3D Studio entry.** The Studio preview on the Event overview is the main way into the 3D Studio. Until stage 5 it opened a "coming soon" state; since stage 5 it opens the 3D Studio, which reads the same event state (chosen venue, features). See "3D Studio (stage 5)".
- **Intro clip.** The intro strip (2026-12-06, Antonio's request): Ana's story as a comic strip of four frames drawn in code, in a row on the night blue pop-up (one at a time on phones): the date in Rio (narration box), Ana asking on her sofa (speech bubble), her Agent typing then answering with the plan, and the draft ticking in on Bash. Each frame draws in with small motions inside it, then its words pop in and stay long enough to read (at least 3.2 s, about 0.34 s a word; 15% faster than the first cut); the strip then folds itself away and the Tour carries on. Pause and Skip in the strip; "Replay the story" under the step 1 caption once it has folded.
- **Welcome card.** When the Platform opens (until closed or the Tour starts, once per page load), a white card hangs under Take the tour: it suggests taking the tour and says this is a demo where some features are only illustrative, inviting the visitor to explore. Its only control is a red close circle in its top right corner. On phones it sits at the bottom of the screen.
- **Language.** English UI and Site, with Brazilian reality kept: R$, Pix, sinal, festa de 15 anos, notas fiscais, Brazilian supplier names.
- **Hosting.** Static files only, entry file `index.html`, relative paths, hash routes, no server, no secrets, a small link back to `../`. Released by hand to `antoniobento.me/bash/` with a sync script (`docs/release-to-mysite.md`); Antonio commits and deploys the personal site himself, or Claude does with his OK (release 6 onward).

### Design system (stage 3)

The binding design brief is "Stage 3 decisions" in `docs/status.md`; product context for the design skill is in `PRODUCT.md`, and the design system's record is `DESIGN.md` (written with Impeccable after the tokens exist).

- **Scope of stage 3.** A design system as CSS variables, a restyle of every existing screen and of the Tour, and a static Site Home hero. No layout, navigation or content redesign (stage 4). Small CSS transitions only; reduced motion is respected from the start.
- **Approach.** Plain CSS with variables, no Tailwind and no component library (note in ADR 0001); a few hand-made components. Icons from Lucide. Impeccable is the design skill.
- **Feel.** The Site leads with the party; the Platform is trust first with the party as an accent. Light only: the Platform is light with a night blue top bar, and night blue is the party surface (active event card, Choice points, party night, Tour).
- **Palette.** Blues: night blue #1B2A57, deep blue #255191, world blue #4C97DE, mist #C3D3EC. Brand: Bash red #E0193F, magenta #9E1D59, violet #8B3AA1, ember #420103. Characters and status: teal #2EC4B6, yellow #F2D94E, pink #F4A6C8, peach #F5C28E. Ink is night blue (never pure black); paper is a cool near-white (about #F6F8FC); cards are white; greys are tinted from night blue. Red is the brand, the CTA and the exclamation; danger also uses red, always with an icon and a label. Teal and yellow are never text on light surfaces, only tinted fills with dark text. Violet and magenta are for the brand and party moments, never status.
- **Status badges.** Pill, tint, icon and label. Feature status: Not booked grey outline; Awaiting confirmation yellow; Sinal needed red; Ready teal. Payment status: Payment due red; Up to date mist blue (clock icon); Paid in full teal; Included grey; none before the request (a quiet dash).
- **Type.** Self-hosted from Fontshare. Tanker for Site display headlines only (never in the Platform); Clash Grotesk for all other text; Switzer for numbers in tables and the Wallet balance (Clash Grotesk has no tabular digits, Switzer's digits are equal width); Bagel Fat One for the wordmark only. Platform base 14px, compact like Linear, headings Clash Grotesk 600, numbers right-aligned. Site base 18px, Tanker from about 80px.
- **Shape.** Flat surfaces: no shadows, glass or gradients, except the wordmark and favicon gradient. Pills for navigation, buttons and badges; 16px corners on cards; 8px on inputs and table frames.
- **Focus.** A 2px world blue focus ring with a small gap, on the Site and the Platform.
- **Wordmark and favicon.** "bash" in lowercase Bagel Fat One, tight negative tracking so the letters touch, filled left to right with red → magenta → violet; a white sticker outline on dark surfaces, none on light. Favicon: a bubble "b" with the same gradient on night blue. Both made in code, no image files.
- **Platform components.** Patterns from Cycle, in Bash's palette and fonts: one filled action per screen with ghost buttons beside it; module bar items with a leading icon, 13px medium text and a mist wash on hover and when active (restyled in place; a sidebar is a stage 4 decision); tinted pill badges; white cards on paper. Tables follow Linear and Stripe: compact, numbers right-aligned. The search input and filter pills (with a trailing X) are specified in DESIGN.md and built in stage 4 when a screen needs them.
- **Demo stand-ins.** Buttons that drive the demo rather than the product ("Supplier confirms", "move today to") use a dashed outline with a "demo" tag and are never the filled action.
- **Tour.** Caption box and intro clip on night blue with white text; Next is the red filled pill; Back and Exit are ghost buttons (stage 2 and 3 also had Play / Pause, removed in stage 4). At a Choice point or Action point, the element to click gets a red pill ring with a gentle pulse (off with reduced motion).
- **Site navigation.** A floating nav (Editorial direction, chosen 2026-12-04): the wordmark on the left, plain mist page links in the centre (the current page on a soft wash), a red "Open Bash" pill on the right; on mobile, wordmark, Open Bash and an outlined Menu pill that opens a full-screen night blue sheet. The wordmark itself is under review (neon outline candidates).
- **Static Site Home hero (stage 3, Editorial direction chosen 2026-12-04).** Deep navy; a Clash Grotesk sentence-case headline anchored bottom-left, "Think of the event." in mist and "Bash takes it from there." in white, no red key word, then one supporting line, "Every venue, every supplier, everything connected. Powered by AI, backed by people." (Antonio's copy, 2026-12-04); an empty isometric stage drawn as a fine-line blueprint that bleeds off the bottom edge on desktop and sits above the headline on phones, ready for the Hero world. Antonio rejected the first version (Tanker poster headline, red "REAL" sticker, solid blue stage) as too gamified.

### Site landing (stages 6 and 7)

- **Hero world (stage 7, its own grill).** *(Superseded by "Hero world (stage 7)" below where they differ: no characters, four scenes, no ScrollTrigger or Lenis.)* Blueprint aesthetic (chosen 2026-12-04): every scene is drawn in fine wireframe lines; the swarm builds each piece as wireframe, and only when the whole build is done does the scene transform into the complete, solid object. Whether characters stay, and how playful they are, is open for the stage 7 grill (the Site should feel elegant and professional, not gamified). Built in 2.5D: isometric SVG scenes and characters animated with GSAP, plus a canvas layer for the cursor swarms and crowds of dots (ADR 0003). GSAP ScrollTrigger and Lenis for scroll. Scenes cycle through the events Bash runs; each change is built by one or two labelled Agent cursors dropping a brief, the red Bash swarm building the venue piece by piece, and a single Guardian cursor giving the final tick. Bigger events zoom the camera out, and characters shrink into dots that stream through the gates. Example: a small wedding (arch, rows of guests, cake table, dancing) gives way to a tennis tournament (court lines, grandstands, food court, reception, entrance gates).
- **Landing structure (stage 6).** The hero's world bleeds off its bottom edge into the next section, which rises over it as a paper card with an arched top. Then full-bleed bands about one viewport tall, with asymmetric display titles (Clash Grotesk, the Editorial direction; Tanker is no longer used on the Site) that bleed off the edge; the background shifts between paper, mist and night blue; at most one red band per page, red otherwise only on CTAs and key words. Diagrams use a restricted set (world blue, night blue and one red accent).
- **The Platform on the Site.** *(Replaced in stage 6: see "Site pages (stage 6)". The Site shows idealised 2035 product visuals coded for the Site, not Demo components.)* One big visual per section, in a clean contained card.
- **Other Site pages.** Same fun feel, but clean and informative.

### Platform depth (stage 4)

The binding record of the grill is "Stage 4 decisions" in `docs/status.md`.

- **Releases.** Three releases inside the stage, each deployed: **4a** event state changes (Packages, Included, Event phases, Next step, commission, Action points, 14 steps) plus the sidebar, the Event overview layout, the Demo control and the removal of Play; **4b** supplier research, data and visuals, the Marketplace, contracts, Wallet, Guests, Financials, Agents and the Guardian panel; **4c** the Tour as a guide (spotlight, callout, glide), the time jump, then critique, audit and polish.
- **Impeccable throughout.** Every UI ticket uses Impeccable: `shape` before a new screen or pattern, `layout`, `typeset` and `animate` while building, the detector hook stays on, and `document` keeps DESIGN.md current. Each release ends with `critique` and `audit`, then `polish` on the findings Antonio picks.
- **Event state: Packages.** A supplier sells 2 or 3 Packages (venues have one Rental package). An Event feature's choice is a supplier and a Package; the price, sinal and Payment rule are the Package's, the commission rate is the supplier's. Choosing replaces the previous choice everywhere. The Guardian's tip switches Sound to the same supplier's smaller Package.
- **Event state: Bash's Choice.** One supplier and Package per Event feature, computed for Ana's event (fit to date, guests and area, then rating and price). An event may have several features in one category (DJ 1 and DJ 2; a festival's two sound companies): each later one gets the best supplier not already recommended for an earlier one (decided at ticket 25). The Agent's draft picks it in every feature except Sound, where it took the same supplier's bigger Package.
- **Event state: Marketplace reads.** Categories with their supplier counts; a category's suppliers that fit the event (date, guests, area) and all of them ("Show all"); what the event already has in that category.
- **Event state: adding features.** "Add to event" creates a new Event feature, Not booked, with the chosen supplier and Package; a feature added this way can be removed while Not booked. The Agent's draft keeps exactly 14 features and the Tour never adds any.
- **Event state: Payment status.** None before the request (shown as a quiet dash, "no payments yet" for screen readers); **Included** for Included with venue features (never due, never paid); then Up to date, Payment due, Paid in full as before. Up to date shows a clock icon; only Paid in full shows a check.
- **Event state: Event phases (revised in the 4b grill, critique F17).** Plan (Event overview, Marketplace, 3D Studio), Book (Contracts), Pay (Wallet), Run (Guests and run sheet), Wrap up (Financials). The sidebar follows the Next step: each Next step belongs to a phase (Plan: Review your Agent's draft; Book: Review and sign all, Waiting for suppliers; Pay: Fund the Wallet, Pay sinais, Choose a Payment mode, Approve payments; Run: The party is on; Wrap up: Finalise, Withdraw what's left). The Next step's phase is now, earlier phases are done and later ones later, so exactly one phase is now; All done marks every phase done. A phase is done when Ana has nothing left to do in it, even while scheduled payments still go out under Automatic. Under Ask me first, a payment falling due brings back Approve payments, so the rail returns to Pay until she approves. This replaces the ticket 17 rules (Plan done when every feature is requested, Book when the event is ready, Pay when everything is Paid in full, Pay and Run both now on party night).
- **Event state: Next step.** One action read from the state, in order: Review your Agent's draft → Review and sign all → Waiting for suppliers (with the expected date) → Fund the Wallet → Pay sinais → Choose a Payment mode → Approve payments (Ask me first only) → The party is on → Finalise → Withdraw what's left (only while money is left in the Wallet; Wrap up is already done) → All done. A new action, "Looks good" (the draft banner's button and the card's action at that step), ends the review; the Tour's venue choice ends it too, and so does requesting any feature (signing means the draft was reviewed; decided at ticket 18). Waiting for suppliers expects them by 14 March, or today once that has passed.
- **Event state: the Guardian's tip (4b grill, critique F10; revised in the ticket 36 polish).** The tip has three statuses: Open, Done (Sound has the smaller Package, however Ana got there) and **Kept** (Sound is requested with another Package, so the tip can no longer apply). Apply chooses the smaller Package itself (critique F7), so the old Applied status is gone. The Guardian card and the Guardian panel read the same status. Under Kept the card says "You kept the Large system." with no Apply and no blame; Done shows only the result and the new budget gap. From party day on the tip is history: the card speaks of the night (on call tonight; here for the wrap up).
- **Event state: money.** No organiser fee: nothing is added to the plan total, funding or Wallet. Each supplier carries its commission rate (12% standard, 10% verified or high volume; about 5% on a supplier's own repeat clients, which never applies to Ana). New reads: commission total, notas fiscais (one per payment made) and the rows of the accountant export. Pay sinais pays every sinal due in one action. Prices are in today's reais; the budget stays R$130k and the draft's plan total sits a few thousand under it.
- **Tour script.** 14 steps (see Tour route). A step can be a Choice point (a decision recorded in the Tour's choices) or an Action point (a step the visitor does: Review and sign all, Fund the Wallet, Pay sinais, Approve payments); both hold Next until done, unless the state already shows it done, so the Tour never gets stuck. Play and its timer are removed from the code, tests, spec and glossary. After Next on step 14 the caption becomes a **closing card**, not a 15th step (4b grill, critique F16): the party in numbers (250 guests, 14 suppliers paid, how far under budget, ratings given), three things to try (take the tour again and choose differently; talk to Juliana in the Guardian panel; see what Ana's agent did in Agents), "Explore Bash yourself" (filled) and "Back to the Site" (ghost). Built in 4b as the last ticket before its critique, because it points at 4b screens.
- **Tour as a guide (release 4c).** The page scrolls smoothly to the step's target, a spotlight dims everything else, the target gets the highlight ring, and the caption is a callout beside the target that glides to the next one. Each Tour step names its target or none; a step with no single target (step 2's narration, the closing card) shows the caption centred with no spotlight. Choice points say "Choice point", Action points "Your turn". On phones the caption stays at the bottom. The caption never covers its target or the focused element, at 1440 or 390 (critique F18, audit B7). Screen changes the code makes (the Tour's Next and Back, `navigate()`) use the same native View Transition as clicks, so the glide and the screen change read as one motion. Reduced motion: no smooth scroll, glide or transition, instant steps, the highlight stays.
- **Time jump (release 4c).** A coded full-screen overlay of about 6 s: the date runs from 14 March to 21 April, a sun and moon arc cycles, the countdown drops to zero. Under Ask me first it stops on each date payments fall due, read from the event state: 14 April (a week before: "Before" payments and the first half of "Split") and the morning of 21 April ("At the start" payments). At each stop "today" is that date, so the Wallet shows those payments as due today, never past-dated (critique F21); the Approve payments Action point waits, the sidebar's Pay is now, and the jump resumes after approval. Under Automatic and Pay everything now it never stops. Skippable (Skip lands on the next stop, or on party night); instant under reduced motion. It is a dialog with focus moved into it, Escape skipping, and its date and stops announced as live text (critique F26, audit B4). No Wallet balance ticker.
- **Navigation.** A left sidebar scoped to the active event, grouped by Event phase with done / now / later markers; top: "All events" (Workspace home), the event name and countdown; bottom: Agents, Ticketing and Juliana's avatar (opens the Guardian panel). It replaces the module bar. The current page keeps the mist wash; the Now marker is an outline pill (1px deep blue border, deep blue text, no fill), so the two never look alike (critique F23, 4b polish). On phones, a menu button in the top bar opens it as a sheet. Screen changes use the browser's native View Transitions (no library); content eases in; instant under reduced motion.
- **Event overview.** A vitals strip (countdown, readiness, plan versus budget, Payment mode), the Next step card, the Features list above the fold; "Supplier confirms" moves into the Demo control. Since the 4b grill (critique F8) it is a status overview: Features rows carry no booking actions (no "Request and sign" pills, no repeated fund links), only their badges; a feature's name opens its contract drawer; choosing or changing the supplier stays a Marketplace link. Booking actions live in two places: the Next step card (all at once) and the contract drawer (one at a time).
- **Demo control.** One small "Demo" control in the top bar ("Jump to date", "Supplier confirms"), inside the menu on phones, styled as a demo stand-in. Release 4c: "Start over" returns the event to the Agent's draft (with a confirm); "Party day" is disabled until something is booked, with a line saying why (critique F12); during the Tour the control is disabled with a note ("The Tour is driving; exit it to use the Demo control", critique F14). "Take the tour" asks before it replaces progress made by hand (critique F13).
- **Accessibility (release 4c, from the 4a audit).** The intro clip and the time jump are real dialogs (focus moved in and returned, live text); each screen sets `document.title` and the route change is announced (B5); table scrollers are focusable and every table has a caption (B6); every target is at least 24px (B8: the info button, Sign out, the back link); dashed demo borders reach 3:1 (B9); the Choice point ring's pulse moves with transform, not `inset`; the info popover listens to scroll only while open; the stragglers in `.page-intro p` and `.studio-preview p` are fixed; programmatically focused headings show no full-width focus box (`:focus:not(:focus-visible)`, critique 4b F23).
- **Release 4c polish (from the 4b critique).** Voice (F17): the Platform speaks to Ana as "you" everywhere; "Ana Ribeiro" stays only in legal and signature lines; the sign-all heading reads "Prepared by your Agent, for you to sign". Technical supplier pages cap the blueprint hero so Packages show above the fold (F14). Marketplace category tiles use category images, not supplier logos, the "18" balloon photo goes, and the count gap closes (F15). Package cards get a border only for Bash's Choice (F22). The Features table has one link style and a dash in Price for Included features (F24). Financials bars say their values unambiguously and "Nothing paid yet" is said once (F25). Past events on the Workspace home get their own covers (F26): candid party photos, AI images Antonio makes in Gemini from prompts a ticket lists (warm, natural light, no text, landscape 3:2, Ana at most a blurred figure), one for Ana's 40th birthday and one for Pedro's baptism; the current venue photos stay until they arrive. Tables at 390 stack their rows so the status stays on screen (F27). The category callout moves to where it explains the buttons (F29). An unknown category route links back to all categories (F30).
- **Info popovers.** On sinal, Payment rule, Payment mode and the named Guardian, wherever they appear.
- **Marketplace screens.** Category tiles; inside a category the line "Showing N of M <category> that fit <guests> on <date> in <area>" and "Show all"; "In your event: <supplier, Package>" at the top when the event has it; supplier cards with photo or illustration, rating and the Bash's Choice tag; a supplier page with gallery, "what's included" icon chips, capacity as a small figure and Packages as side-by-side cards with "Choose" or "Add to event". No tables here.
- **Contracts screens.** The table stays as the index. "Review and sign all" opens one summary headed "Prepared by your Agent, for you to sign" (release 4c voice; it was "Prepared by Ana's agent, signed by Ana") (each supplier and Package, price, sinal, Payment rule; the cancellation terms the contracts share said once above the list) with one signature. When the Guardian's tip is still open, the summary shows a note above the list ("Juliana suggested Sound A's Small system (saves R$4.000). Signing now books the Large system.") with a ghost "See the tip first" that closes the summary and opens the Guardian panel on the tip. Each row (here and on the Event overview) opens a contract drawer: parties, supplier and Package, price, sinal, Payment rule, short placeholder cancellation, change and force majeure clauses, and a signature block showing only what has happened ("Signed by Ana Ribeiro via Ana's agent mandate, 7 March 2035 · Countersigned by <supplier>, 14 March 2035", or "Signed by Ana Ribeiro herself, over the Mandate's limit"; dates only, since the demo has no clock: the event state records the day Ana signs and the day the supplier countersigns). The drawer holds the one-at-a-time actions: a Not booked feature shows the unsigned Standard contract with "Sign this contract"; Sinal needed shows "Pay sinal", or "Fund the Wallet first" when the Wallet cannot cover it. Contracts rows carry no action buttons, stay one line, and drop the Payment status and Cancellation columns (Antonio, ticket 28: payment status lives on the Event overview, Wallet and Financials; the clauses live in the drawer).
- **Wallet screen.** Rows grouped by feature, one line each (next payment, paid of price, Payment status), expandable to its payments; one status column, where each payment's own state (Paid, Due now, Scheduled, On confirming, Once signed) agrees with the feature's Payment status. Every Fund button opens one dialog: a summary (amount, what it covers by when it goes out, the escrow line), then "Pay with Pix" shows a mock Pix QR that turns to "Paid" after a moment; the Wallet gets the money as the dialog closes, which is when the Tour's Fund Action point passes (Antonio, ticket 29). The Withdraw section has one heading and, with nothing free to withdraw, collapses to one line with "Withdraw anyway".
- **Financials screen.** Budget versus actual by category (horizontal bars), committed versus paid, "You paid no fee. Suppliers paid Bash R$X in commission", notas fiscais, and "Export for your accountant", a CSV made in the browser and downloaded (no server). Decided in ticket 30 (Antonio): each category's budget is what the Agent's draft priced it at (what the Agent's draft left of the R$130k is "not allocated"; a category Ana adds has no budget); one bar per category with three layers (budget outline, cost, paid), its values in words beside it; committed versus paid is the totals strip above (Budget, Cost of the plan, Committed, Paid); the commission line sits right under the totals ("so far" only until finalised); notas fiscais are a table, newest first, the latest five then "Show all"; the export has one row per payment (Date, Nota fiscal, Supplier, Feature, Payment, Amount (R$)). The per-feature cost table is gone (the Wallet and Event overview have it). The event state records the day each payment goes out.
- **Guests and run sheet.** Static data, not event state, except the chosen suppliers' names. Before the party: 250 generated guests with RSVP (Confirmed / Pending / Declined) and table number, with the search input and filter pills from DESIGN.md. Party night: check-in progress, the run sheet with a "now" marker, the ice alert as a timeline. "Export list" downloads the guests on screen (search and filters applied) as a PDF or a Word file (.docx), made in the browser (added 2026-12-05 at Antonio's request).
- **Agents.** Ana's Agent, its Mandate (spending limit, what it may sign, what always needs Ana) and a timeline of what it did for the draft ("Searched 48 venues, shortlisted 3, held no dates, left the choice to you"). It replaces a Planner screen. Contracts Ana signed herself over the limit get their own entry ("You signed 12 Standard contracts yourself ... over the Mandate's R$130.000 limit, so they needed you"), and the Mandate card says how far over the signed total is.
- **Guardian panel.** Slides in from the right on any Platform screen: a short scripted thread with Juliana, opening with a greeting for the moment (the draft, party night, after) and, before the party, her tip with its Apply while the tip is Open; three scripted reply chips per moment (critique F8; e.g. "Why the smaller sound system?", "What happened with the ice?", "What's left for me to do?"), answered from the event state; Call shows her hours (9:00 to 18:00) and that the ops centre covers the night.
- **Release 4b polish (ticket 36, decided with Antonio).** The Mandate's spending limit is a rule of the event state: the Agent signs via the Mandate only while the signed total stays within it; over it, Ana signs herself (Review and sign all is one signature, so a batch that goes over is all hers), the sign-all dialog and the contract drawer say so before she signs, and the contract records who signed (critique F2). Finalise is possible only from the day after the party, once every feature is Ready, and asks for one confirm listing what will be paid (F1). The Wallet's filled button is the Next step's when that step happens in the Wallet, and no Wallet button is filled otherwise (F1, F5). Each Payment mode has a one-line explanation under the picker, and the picker closes once the event is finalised (F12, F6). Copy follows the moment of the event on party day and after (Studio preview, Readiness, Payment mode, the Guardian card, the Workspace card, which now shows the Next step) (F6). The Event overview shows one red badge per row: a Sinal needed row's Payment status reads "Sinal first" (F4). Bash's Choice names the Package when the rating is the Package's (F9). The closing card counts guests who came (231 checked in), says an over-budget result as a sentence with its cause instead of a headline number, shows the chosen venue's photo, and puts Explore Bash yourself first (F3); its three things to try are row links with an arrow (F13). Check-in counts against confirmed guests (F28). Ratings: the sound comment follows the tip (F11), and the last Next step no longer asks to rate (F10). Photos: the srcset states each file's real width, a "-1280" identical to its "-640" is dropped, a photo is never drawn wider than its widest file, and the page's main photo loads first (audit N1, N2). Antonio's AI images are used: Juliana's and Ana's portraits as avatars, Sofia's moodboard and the three decoration concepts on the 3D Studio page (audit N4). The Botafogo venue, whose old fictional name belonged to a real business, is renamed "Flutuante Enseada", a floating deck, to match its photos.
- **Release 4c polish (ticket 41, decided with Antonio).** While the Tour runs, an action it does at a later step is held: in its place a quiet line says "The tour comes to this at step N" (Review and sign all, Fund the Wallet, Pay sinais; Looks good waits for the venue Choice point), so a click ahead of the script never leaves the caption contradicting the screen (event state read `tourHolds`, tested). Bash's Choice never moves to the visitor's pick: when nothing in a category can change or be added, it is the existing feature's own Choice (`bashsChoiceInCategory`, tested); the tag has no match score. Where Choose is offered, the Package card says what it does to the money ("R$12.000 more than Casa Amendoeira · plan R$8.500 over budget"). A Tour step's caption follows the screen within the step (the Venues page, a venue's page, the Sound marketplace) and the moment (each time jump stop, the landing under each Payment mode; step 14 under Pay everything now). Step 2 points at the active event card, step 11 at the Payment mode pills with their explanations, the closing card sits on a full dim; only Bash's Choice wears the ring among the venue cards. The Tour keeps keyboard focus: soon after a step change, a focus the Tour lost goes to the caption. The Platform loads as its own chunk, so the Site does not download it.
- **Ticketing.** A polished "not used for this private event" state: two lines and a small preview image.
- **Workspace home.** The active event card with the chosen venue's photo, the countdown and the current Event phase; past events with cover photo, date, guests and total; "Plan it again" opens a "coming soon" note.
- **Content research.** A research ticket first maps Brazilian event supplier categories (what each offers, how it is sold, what is included, what it needs from the venue) into `docs/research/suppliers.md`. Categories: buffet, open bar, DJ, live band, sound, lighting, decoration and scenography, cake and sweets, photo and video, photo booth, security and fire brigade, ceremonialist, generator, cleaning, valet, hostesses, furniture, tents, transport. Then 4 to 6 fictional suppliers per category with 2 or 3 Packages each, and 12 to 15 fictional venues closely modelled on real Rio ones (small corporate rooms, rooftops, beach clubs, large party halls in Barra, a mansion, mountain ranches, one unusual space), 2 or 3 of them marked as 3D Studio candidates for stage 5. Which real venue inspired each is kept in a private note, never in the public repo.
- **Visuals.** Venues, food, drink, decoration, cake and photography: photos of the real Rio businesses each fictional supplier and venue is modelled on, gathered by hand by Antonio (decided 2026-12-05, replacing free-licence stock, which looked generic); bundled only with the owner's permission, warm, one colour grade; the pairings and real names stay in a private note outside the repo. Technical things (sound, lighting, generator, security, stage, power): blueprint line illustrations showing what you get at the event's scale. Portraits of Ana and Juliana, Sofia's moodboard, decoration concepts: AI images Antonio makes by hand from prompts a ticket lists (no image API, no key in the code). All bundled as WebP in two sizes, about 200 KB each at most; each checked by eye (no blur, stretching or watermarks).
- **Business model in the docs.** Bash plans replace the Guardian tiers: Personal (free; pooled Guardian under about R$50k, a named Guardian above), Business (subscription: negotiated supplier discounts, seats and approvals, company agents with limits, invoicing and exports, priority Guardian team), Enterprise (custom, formerly Major). Revenue: supplier commission plus subscriptions, ticket fee (0 to 5%), advances and insurance. `docs/bash-summary.md` and the founding document are updated to match (revenue, unit economics, human layer). The plans show on the Site's Pricing page in stage 6, not in Ana's Demo.

### 3D Studio (stage 5)

The binding record of the grill is "Stage 5 decisions" in `docs/status.md`.

- **Scope: the minimum.** The chosen venue in 3D with the event's features, Day / Night, an orbit camera and preset views, reading the event state, opened from the Studio preview. No editing.
- **Venue twins.** The 5 venues that fit Ana's event (Casa Amendoeira, Terraço da Lagoa, Galpão Recreio, Sítio das Bromélias, Centro de Eventos Atlântico) have a Venue twin; the catalogue marks exactly these 5 as having one, replacing the stage 4 "3D Studio candidate" flag (so Casarão das Mangueiras, which never fits, has none). All five come from one parametric builder (footprint, covered or open, garden, pool, glass roof) plus one signature element each from the venue's description: Amendoeira's glass roof with the dance floor opening onto the lawn; Terraço's deck and pool facing the sea; Galpão's brick warehouse and mezzanine; Bromélias' covered hall among trees on a slope with lawns; Atlântico's plain air-conditioned hall on a business-centre floor (one of its four halls). Tables, bar, stage and the rest follow one layout pattern adapted to each footprint.
- **Not scanned yet.** A venue without a twin shows "<Venue> hasn't been scanned for the 3D Studio yet.", the "Your features" list with every feature as not in 3D, the Moodboard, and a link "See venues with a venue twin" to the Venues marketplace. No invented scan visit. In practice the Demo never reaches it (every venue without a twin is one that does not fit the event, so it cannot be chosen; release 5 critique F17); the state stays as a guard, and the Studio preview card then reads "<Venue> isn't in 3D yet".
- **Style.** An architectural massing model: matte paper-white volumes, flat colours from Bash's palette, soft light, no textures, no downloaded models. Night brings the party mood: a dark scene, coloured light rigs, a glowing dance floor. Not blueprint (the Hero world's and the technical suppliers' look) and not realistic.
- **Event state: the scene read.** A new read gives the scene for the current state: the chosen venue's twin (or "not scanned"), the objects placed from the Event features, and the features not in 3D. Every feature in the plan appears whatever its Feature status. Objects: 25 round tables of 10; a dance floor; a DJ booth (for DJ 1 and DJ 2); speakers whose size follows the Sound Package (the Small system smaller than the Large); bar counter; buffet tables; cake table; light rigs (lit only at night); decoration as flower and colour accents in the moodboard's colours. Features with no object (Photographer, Security, Ceremonialist, an added photo booth and other added categories without one) are "not in 3D". Generator and Cleaning, Included with venue, are not in 3D either. Adding or removing a feature changes the scene. No new event state actions.
- **People.** Rounded capsule tokens in mist and world blue, no faces, no motion; one per confirmed guest in the guest list (238). By day all sit at the tables; by night about two thirds at the tables and a third on the dance floor, in fixed positions.
- **Controls.** Orbit, zoom and pan; three preset views (Overview, From the entrance at guest eye height, Dance floor); Day / Night; People (on by default); Infrastructure, visible but disabled and marked coming soon. The Studio always opens on Overview, Night, People on, whatever the date; nothing is remembered between visits. No dragging, editing, walk mode or sunset.
- **Selection.** Clicking an object, or its row in "Your features", highlights the object and shows a small card: the feature name, supplier and Package, its Feature status badge and "Open contract", which opens the existing contract drawer.
- **Motion.** At night the light rigs cycle slowly through Bash's party colours and the dance floor glows gently; under reduced motion the lights hold still. The camera orbits by itself only at Tour step 6 (one slow orbit, none under reduced motion), never when idle.
- **Layout.** Inside the Platform shell (sidebar and top bar stay). The canvas fills the main area; a slim toolbar on top (views, Day / Night, People, Infrastructure); a narrow side list "Your features" (In 3D, then Not in 3D; it was "In this scene" until release 5) with a collapsible "Moodboard" item holding Sofia's moodboard and the three decoration concepts (moved from the coming soon page). On phones the canvas comes first and the list below; touch orbits.
- **Accessibility and fallback.** The canvas has a label naming the venue ("3D view of Casa Amendoeira with your event's features"); the "Your features" list is the full keyboard and screen reader way in (selecting there highlights the object); views and toggles are plain buttons with pressed states. Without WebGL, a line says the browser cannot show 3D, and the list and the Moodboard still show.
- **Tour step 6 (closes 4c critique F10).** Stays a narration step (no new Choice or Action point; the Tour keeps 14 steps): the 3D Studio on the visitor's venue with their sound system, the spotlight on the canvas, one slow orbit, and a caption naming the venue ("This is Casa Amendoeira on the night of the party, with the 9 features that stand in the room. Juliana's tip is in the room: the Small speakers. Drag to look around."; the tip's sentence only while the tip is Done; release 5). Its target moves from the coming soon card to the canvas.
- **Studio preview card.** On the Event overview, naming the venue and how many features stand in the room ("Casa Amendoeira in 3D, with 9 of your 14 features") and "See the party before it exists." (tonight's, again); it loads no 3D. Decided in ticket 47 with Antonio: it leads with a still picture of the chosen venue's twin at Night (from the Dance floor view with the rigs lit since ticket 71, critique F20; from Overview before), one per Venue twin, made once by `scripts/studio-stills.mjs` and bundled (`src/assets/studio/`).
- **Release 5 polish (ticket 47, decided with Antonio).** Overview frames the room tighter from the front right, aimed between the room's middle and the dance floor, under a brighter night light and a half see-through roof frame, so the party is the subject (Tour step 6 turns from there); Terraço's sea is world blue. From the entrance stands on the threshold, looking over the guests' heads. Step 6's caption names the features that stand in the room, Juliana's tip (the Small speakers) while it is Done, and "Drag to look around". A venue without a twin makes the preview card say "<Venue> isn't in 3D yet" and "Your features and the Moodboard are listed there." The THREE.Clock deprecation warning in the console comes from react-three-fiber 9 with three 0.187 and stays until the library moves on. The side list is "Your features" (In 3D, Not in 3D). Hovering an object names its feature beside the pointer and tints its row; picking a feature in the list glides the camera to frame its objects (instant under reduced motion; not for the venue and the decoration, which fill the room). The selection card sits over the canvas's top right corner, next to the list; on phones the pressed row scrolls clear of the sheet. Pressed toolbar pills carry a check; Infrastructure's "Coming soon" is a plain note at the toolbar's end. While the 3D code loads the stage says "Building <Venue> in 3D…"; the Event overview fetches that code ahead, when idle, and so does pointing at or focusing the sidebar's 3D Studio link. Performance: shared materials, the chairs, table tops and centrepieces drawn instanced (about 100 draw calls a frame instead of 400), the night loop pauses while the canvas is off screen, and the WebGL check runs once and releases its context.
- **Build.** react-three-fiber with drei (ADR 0001), in its own chunk loaded only on the Studio route, so the Site and the rest of the Platform download none of it. Every model is made in code from simple shapes.
- **Impeccable.** `shape` for the Studio page before building; the release ends with `critique`, `audit` and polish on the findings Antonio picks (that ticket also asks him about the still pictures). One release (5) to mysite at the end of the stage.

### Site pages (stage 6)

The binding record of the grill is "Stage 6 decisions" in `docs/status.md`. This section replaces "The Platform on the Site" above.

- **The Site sells the Bash of 2035, not the Demo.** No Demo screenshots and no frozen Platform components. Product visuals are idealised 2035 screens (Wallet, Guardian thread, contracts, run sheet, the agent's Mandate and so on) designed in HTML, CSS and JS for the Site only, in Bash's design system, readable and lightly animated. The Site may promise more than the Platform shows; no new Platform stubs.
- **Copy first.** All Site copy lives in one copy doc in `docs/` drafted from a full read of the founding document, approved by Antonio before building. The pages take their words from it. Stated in the present tense of 2035; figures as facts; real-world sources only on Our story, cited. The film's files are never touched, and exact consistency with the film is not required. Invented milestones may use real names (e.g. Rio Open, ATP); the footer's fiction note covers them.
- **Pages and routes.** The existing Site routes (Home, How it works, Pricing, Our story, For agents) replace their "coming soon" pages. Each page is a stack of full-bleed bands (the landing structure above), canvas shifting between paper, mist and night blue, at most one red band per page.
- **Home band order.** Hero (keeps the static blueprint stage until stage 7; its own headline) → arched paper card (the problem, three beats) → film band → brand line band → the agent drafts it → 3D Studio (night blue) → money that waits for the work → a person answers for it → who uses Bash → 2035 numbers → closing red band.
- **Film band.** A poster with a play button; the 90 s brand film is a bundled mp4 (under 25 MiB, Cloudflare's per-file limit), loaded only when played, with its English captions. Until the file exists the band shows a styled "film coming soon" poster.
- **Take the tour from the Site.** A button that goes through the fake sign-in as Ana and starts the Tour (same result as signing in and pressing Take the tour; asks first if there is Tour progress to replace, as the Platform already does).
- **3D Studio band.** A coded Studio frame (toolbar, layers panel, measurement lines, a circuit's amps, a sound coverage heat map, crowd flow arrows) around a coded isometric venue in the massing-model style. At the end of the stage, a photoreal render made through Higgsfield (prompts shown to Antonio first; three prompts run on the free allowance, never bought credits; Antonio picked one, the glass hall) replaces the coded venue, with the overlays redrawn through a perspective projection calibrated on the picture. **Higgsfield jobs run last, after the film production ends.** No live 3D canvas on the Site.
- **Images.** Almost none. Big moments on the timeline and the event range are symbolised by coded objects (SVG and CSS), never real logos or recognisable real people. Bundled images, if any, are WebP and checked by eye.
- **Our story timeline.** Vertical, January 2027 to 2035; each milestone has a month, a tag (Product, Market, Money, Event, People) and one line; the current year sticks to the side while scrolling (CSS sticky).
- **For agents code panel.** Static styled text (no live demo), labelled as an example; no real endpoints. Docs and API key buttons open a coming-soon note.
- **Footer.** Shared by every Site page: wordmark, pages, Open Bash, Take the tour, cities, fiction note, link back to `../`.
- **Motion.** Sections ease in when they enter the viewport (plain CSS plus one small in-view observer); instant under reduced motion. GSAP, ScrollTrigger and Lenis wait for stage 7.
- **Responsive.** The Site is responsive (desktop-first, every band readable at 390 px).
- **Release.** One big release at the end of the stage. Impeccable `shape` before each page; one light `critique` and polish pass before the release.

### Hero world (stage 7)

The binding record of the grill is "Stage 7 decisions" in `docs/status.md`. ADR 0003 (amended) holds the technique.

- **Where.** The Hero world replaces the static blueprint stage inside the Site Home hero's world slot; the hero copy, headline and buttons are unchanged and stay on top. It answers critique F9 (empty top half).
- **Technique (ADR 0003, amended).** Isometric SVG for the scenes, a canvas layer on top for the cursors, the swarm and the crowd dots, one GSAP timeline per cycle. No Lenis, no ScrollTrigger. GSAP is a new dependency loaded only with the Site Home (code-split from the Platform and the other Site pages).
- **Scenes as data.** Each scene is described by data: its caption (event line and the beat lines), its cast (the organiser's Agent role labels, the Guardian's name), its pieces (isometric volumes on the floor grid, each with its wireframe and solid look), its floor size (camera scale) and its gates and crowd size. The cycle code is shared, so a new scene is new data plus any new piece shapes.

| # | Event line | Agents | Guardian | Pieces |
|---|---|---|---|---|
| 1 | Festa de 15 · 250 guests · Rio | Ana's agents (suppliers, finance) | Juliana | hall, dance floor, DJ stage, round tables, bar, cake table, light rig |
| 2 | Wedding · 150 guests · Santa Teresa | Clara and Rafael's agent | Beatriz | garden, arch, rows of chairs, tent, long tables, bar |
| 3 | Amateur tennis open · 1,200 a day · Rio | the club's agent | Marina | court lines, net, grandstands, clubhouse, food court, gates |
| 4 | Convention · 10,000 a day · São Paulo | the promoter's agent | Enterprise team | main stage, exhibitor hall, artist alley, food courts, gates |

Clara, Rafael, Beatriz and Marina are invented.
- **One cycle, about 10 to 12 s (about 15 to 17 s since stage 8).** Brief (the Agent cursors arrive and drop a brief card) → build (each cursor of the red swarm works on its own, drawing one line after another wherever no other cursor is working; revised 2026-12-06 at Antonio's request, was: the swarm flies to each piece in turn) → tick (the Guardian cursor arrives, a tick) → solid (wireframe gives way to the massing-model fill) → crowd (dots stream through the gates and spread over the floor) → hold → clear (back to wireframe, pieces fade) while the camera pulls back to the next scene's floor size. After scene 4, a soft fade into scene 1 at its own scale.
- **Cursors.** Agent cursors are abstract stand-ins for the organiser's Agents (outside AIs, per the glossary), labelled by role only (suppliers, finance); the organiser is named in the caption. The swarm is labelled "Bash" once. The Guardian cursor carries the Guardian's name. Each role has its own colour, so the eye can follow who does which part (Antonio, after the grill): the suppliers Agent teal, the finance Agent yellow, the Bash swarm Bash red, the Guardian white; each label sits in a small pill of its cursor's colour. Neon coral is not used for cursors (the wordmark is the Site's one glow).
- **Solid look (replaced in stage 8 by the Hero 2.0 diorama; see "Polish and publish (stage 8)").** The 3D Studio's massing-model style flattened to isometric SVG: paper-white volumes with three face tones for soft light, flat Bash palette accents (dance floor, stage, court), on the navy ground. Blueprint lines are the existing hero stage's fine mist lines.
- **Caption.** Small mist text at the top right of the world: the event line and one beat line that changes with the timeline. The world itself stays hidden from screen readers; the caption is decorative too (the hero headline carries the meaning), so it does not announce changes.
- **Motion rules.** Pauses when the hero leaves the viewport and when the tab is hidden; resumes where it stopped. Under reduced motion: scene 1 finished and solid with its crowd, still, with the Guardian's cursor and tick on it and the "Checked by Juliana · Guardian" caption (revised by ticket 61, critique F11). Phones: same scenes, about half the swarm and fewer crowd dots; the world sits above the headline as today.
- **Build order.** Impeccable `shape` as a quick confirmation; a tracer ticket with scene 1's full cycle (timeline, canvas swarm and dots, caption, reduced motion, off-screen pause) that Antonio reviews; then scenes 2 to 4 and the camera between them; last, an Impeccable critique of the Hero world only.
- **Release.** No release of its own: it ships with stage 6's ticket 57 (combined critique and release 6).

### Polish and publish (stage 8)

The binding record of the grill is "Stage 8 decisions" in `docs/status.md`.

- **Order and releases.** (1) Hero 2.0 → (2) full visual review, then the fixes Antonio picks → (3) Founding memo → (4) finish. Each piece ends with a release to mysite; the link is already with Norte. Tickets are numbered from 62.
- **Hero 2.0: what changes.** Only the solid look and what happens after the tick. The brief, the wireframe build, the cursors, the cast, the captions' words and the camera between scenes stay as in stage 7. The solid look becomes a detailed diorama (materials, props, a richer palette), replacing the massing-model look.
- **Hero 2.0: scenes as data, extended.** A scene's data gains its materials (surface patterns per piece), its props, and its signature moment (a short scripted animation over the crowd dots and props that plays during the hold). The shared cycle stays shared: a new scene is still new data plus any new piece shapes. As built in ticket 62: a shape may carry a `material` for its top face; a piece may carry `props`, which only the solid shows; a scene may carry a `moment` made of optional parts (a rally and queues for the tennis open; moving-head lights and the cake for the festa de 15 and an aisle walk for the wedding, ticket 63; flows between the halls, a queue at artist alley and the stage's moving heads for the convention, ticket 64). A crowd area may give exact spots (the wedding's chairs).

| # | Scene | Materials and props (examples) | Signature moment |
|---|---|---|---|
| 1 | Festa de 15 | wooden dance floor, tablecloths, DJ booth, cake, string lights, moving-head light rig | dots dance under sweeping lights; the cake moment |
| 2 | Wedding | grass, flower arch, aisle runner, tent, long tables, string lights | two dots walk the aisle; seated rows turn |
| 3 | Tennis open | court surface with lines, net, grandstand seat rows, striped food-stall awnings and menu boards, banners, gates | two player dots rally with micro rackets and a ball; the grandstand follows the ball; queues at the stalls |
| 4 | Convention | main stage with moving heads, exhibitor hall booths, artist alley, food courts, banners, gates | stage lights sweep; crowds flow between halls; a queue at artist alley |

- **Hero 2.0: technique.** SVG for the scene and canvas for the cursors, swarm and dots (ADR 0003), with materials as patterns drawn in code; no image textures. A Three.js prop is allowed only where it clearly reads better (candidates: the moving-head lights), decided by eye in the tracer; the budget is about 1 MB more on Home, loaded after the hero's text and buttons show. If any 3D is used, ADR 0003 is amended. People stay dots, the tennis players included. *Decided in the tracer (ticket 62): no Three.js; every tennis prop reads clearly in SVG, so ADR 0003 stands as it is. The moving-head lights (tickets 63 and 64) are planned as light cones on the canvas; those tickets confirm it by eye. Ticket 63 confirmed it: the festa's beams read clearly as canvas cones and pools, no Three.js. Ticket 64 the same for the convention's stage lights.*
- **Hero 2.0: timing and controls.** About 4 to 5 s more of play after Confirmed (about 15 to 17 s per scene, about 65 s per loop). A small pause / play button next to the caption, keyboard reachable, with an accessible name; it pauses the whole world and is remembered while the page is open. F2: the Guardian beat line holds at least about 2.2 s. F7: below about 60rem the caption sits in its own row above or below the world, with a capped width. *As built (ticket 64): below 60rem its own row above the world; on desktop it moved from the world's top right to just above it, so the convention's long Guardian line no longer crosses the slab's back corner; its words are capped at 17rem everywhere.* Reduced motion shows scene 1 finished in the new look, still.
- **Hero 2.0: build order.** A tracer on the tennis scene (the 2.0 look, its moment, the pause button, the timing), which Antonio reviews; then the festa de 15, the wedding and the convention, and F7; release.
- **Visual review.** One Impeccable critique covering the Site, Platform, Tour and 3D Studio at desktop, after Hero 2.0 ships. Antonio picks the findings; the picked ones become fix tickets; release.
- **Founding memo: page.** A new Site page with its own hash route, the last item of the Site nav ("Founding memo"), and linked from Our story and the footer. Structure: a full-screen night blue cover (neon wordmark, title, "Rio de Janeiro · January 2027", the tagline "Why every event will be planned by agents, and why someone must still answer for it" or close, a Hero world style blueprint drawing itself behind), then the 2-minute summary, then the memo with a sticky side table of contents that marks the current section (folds into a menu on phones), then the "Bash in 2035" part. Visuals are coded in the Site's style (no images needed): market sizing, the money flow, the event lifecycle, the flywheel, the roadmap 2027 to 2035. The memo's words live in their own content module, not mixed into layout code, so they can be edited as text.
- **Founding memo: voice and content.** Written by the founders in January 2027, in the first person plural; the "Bash in 2035" part is written by Bash in 2035. Source: the founding document, cut (How to use, Open questions, Presentation ideas, decisions log go) and tightened (each section a claim, then evidence). Sections, at least: summary; the problem with evidence; the market; the thesis; the product and how Bash's AI works; supply (winning and keeping venues and suppliers, verification, the scan team and Venue twins); the Guardians (why, how they scale, figures); money (Wallet, sinais, escrow, payouts, Bash plans, Supplier commission, unit economics); regulation and trust (LGPD, payments licensing, AI rules); partners; competition; flywheel and moats; go-to-market; team and how it scales; risks and how each is handled; roadmap; sources. Then "Bash in 2035": the market then, how agents changed buying, the business model at scale, where Bash stands. About 6 to 8 thousand words. Terms follow the glossary (Founding memo, Guardian, Venue twin, Agent, Mandate, Bash plan, Supplier commission). A light check of the main ideas against today's Platform and Site; figures need not match exactly.
- **Founding memo: partners.** Real companies are named as partners (Antonio's call: it shows the market research), each with what it brings; invented companies stand in for partnerships that only exist in 2035. No logos, only names in text. The audience response partner (reading a room's reaction to a business presentation) is opt-in and aggregate only: no one identified, no images kept, the speaker sees a curve of the room.
- **Founding memo: fiction line.** The cover and the PDF carry the Site footer's line: Bash is a fictional company imagined for 2035, a case study by Antonio Bento for Norte Ventures Compass.
- **Founding memo: PDF.** "Download PDF" downloads a real static PDF that ships with the build. It is made by a local script that prints the built memo page with headless Chrome using a print layout (the cover, still, as page 1; no nav; page breaks before major sections; visuals kept). It runs as part of the release, so the PDF always matches the page. No server, no paid service.
- **Finish.** One ticket: technical audit (accessibility to WCAG 2.2 AA, first-load weight, console errors, the build under a `/bash/` subpath); a light mobile check at 390 and 768 px (the Site fully, elsewhere blockers only); a sweep of every finding deferred from earlier critiques (fix the cheap ones, close the rest as won't fix in writing); the share preview in `index.html` (title, description, an image from the Site hero, with absolute URLs to `antoniobento.me/bash/` in its preview tags, since link previews need them, while every asset path stays relative); the connection note for the mysite session (short: the T portal already links into `bash/`); the final release.

### Film 2.0 (stage 10)

The binding record of the grill is `docs/film-2.md` (decisions, the track's analysis, tools, craft rules); this section is the summary.

- **Format.** 75 s, 1280x720, 30 fps, one MP4 under 25 MiB (Cloudflare's per-file limit), plus English captions of the voice-over (WebVTT) made from the final voice timings.
- **Made with Remotion,** as its own project in the repo with its own package, outside the Site's build and tests. Remotion's licence is free for an individual. Every shot is a React composition animated frame by frame; no still images with pans.
- **Look.** The Site's design system: its tokens, fonts and the Hero world's colours are reused, not redrawn. The cursors' roles and colours (Agents, the Bash swarm, the Guardian's cursor, tick and ring), coded Platform UI and the real neon wordmark. **Every world is realistic 3D** (revised 2026-12-09, replacing the Hero 2.0 diorama look): modelled for the film in three.js inside Remotion, with physically based materials, real light, a film camera and life-like motion; people are stylised faceless figures; the blueprint wireframe still builds each world. The drops stay graphic on night blue (huge figures that dots fill, one-word cards). A look test on Ana's festa is approved by Antonio before the other worlds are built.
- **Story.** "Every size, one place": Ana's party problem opens it, the capabilities play at speed across the festa de 15, the wedding, the tennis open and the convention, and Ana's party complete closes it. High energy: a product launch, not an explainer.
- **Music and timing.** Antonio's own track (76.7 s, 123 BPM, 8-bar phrases of 15.6 s; phrase changes at 14.8, 30.4, 46.0 and 61.6 s; drops at 30.4 and 61.6 s). Cuts land on its beat grid, the biggest reveals on the drops.
- **Voice and sound.** A voice-over of about 110 to 130 words from ElevenLabs on Antonio's free account, credited ("Voice: ElevenLabs") on the film band or at the film's end; Antonio generates the takes himself, so no API key enters the repo. Sound effects are made in code. The music ducks under the voice.
- **Real clips (optional).** A few short payoffs where a coded scene becomes real, generated on Higgsfield only while free generation is available; never a paid credit. Crowds only, wide or from behind; matched to the coded scene through start (and end) frames rendered from it. If no free generation is available, the film is all motion graphics.
- **Order and checkpoints.** Creative research and three treatments (Antonio picks) → storyboard and voice-over script (Antonio approves) → project setup, sound kit and voice audition (Antonio picks a voice) → real clips, if free → build → final cut, then release 11. Tickets are numbered from 75.
- **On the Site.** The new film and its captions replace the old ones in the film band; the poster is a frame from the new film; the band's title states the new length. The player keeps loading the film only on play, with captions on. *Revises the stage 6 film band (90 s brand film).*
- **Research hygiene.** Frames grabbed from other companies' films stay out of git and are deleted once Antonio has chosen a treatment; only links and notes are kept.

## Testing Decisions

- **One seam: the event state module.** Tests drive it only through its public actions and assert on what it exposes (Feature status, Payment status, choices, today's date, event ready). They never inspect its internals, so the implementation can change freely.
- **What a good test looks like.** It describes behaviour in the glossary's words, for example: "after requesting every feature and the suppliers confirming, features that require a sinal show Sinal needed and the others show Ready"; "the event is ready only when every feature is Ready"; "paying a sinal makes that feature Ready"; "Included with venue features start Ready"; "choosing Automatic marks due payments as paid when time advances past their due date".
- **Tour tests at the same seam.** Running the Tour script's actions up to a given step leaves the event state as expected, for example: "after step 11, the chosen venue and sound system are in every feature's contract and the chosen payment mode is set"; "every step from start to finish runs without error whatever the Choice point answers".
- **Money and Tour control tests at the same seam.** For example: "paying a sinal reduces the first payment due by the sinal"; "with Ask me first, advancing past a due date leaves it Payment due until payments are approved"; "Pay everything now leaves every feature Paid in full"; "the Wallet balance after finalising equals the deposit minus everything paid"; "replaying the script to step n gives the same state as running it forward to step n"; "running the script after manual changes (a feature requested by hand, the venue changed) never errors".
- **Not covered by automated tests.** Screen layout, animations, the intro clip and the Site's content are checked by looking at them.
- **Design (stage 3) adds no new test seam.** The restyle must not change behaviour, so the existing event state and Tour tests must keep passing. The look is checked by rendering the screens and with Impeccable: its detector hook on every UI edit, then critique and audit (including WCAG 2.2 AA contrast and focus) before the stage is done.
- **Stage 4 keeps the one seam.** Every new rule is a public action or read of the event state module, and the Tour script is tested at the same seam. Examples in the glossary's words: "choosing a supplier and Package replaces the previous choice"; "applying the Guardian's tip leaves the sound supplier unchanged and picks its smaller Package"; "Bash's Choice in each category fits the event"; "a category's fitting suppliers are a subset of Show all"; "a feature added to the event starts Not booked and can be removed only while Not booked"; "a feature not yet requested has no Payment status"; "Included features stay Included through finalising"; "every feature with a price ends Paid in full"; "the Event phase now is the Next step's phase, and only one phase is now"; "on party night only Run is now"; "while sinais are due, Pay is now"; "requesting Sound with its Large system while the tip is Open leaves the tip Kept"; "the Next step after Looks good is Review and sign all"; "Pay sinais makes every Sinal needed feature Ready"; "the commission total equals the sum of each paid supplier's rate times its price"; "there is one nota fiscal per payment made"; "the export has one row per payment"; "an Action point holds the Tour until its action is done, and passes if the state already shows it done"; "the 14-step Tour runs to the end whatever the Choice point answers". Play and its timing leave the tests.
- **Not covered by automated tests in stage 4.** The sidebar, View Transitions, the spotlight and callout, the time jump animation, the Guardian panel, the static Guests data, the CSV download itself and the visuals: checked by looking and with Impeccable critique and audit at the end of each release.
- **Release 4c keeps both seams and adds few tests (Antonio: keep test count small).** Event state: the dates the time jump stops on (under Ask me first, 14 April and 21 April; none under the other modes); "Party day" possible only once something is booked. Tour script: the Tour runs to the end under each Payment mode, approving at each stop under Ask me first. The spotlight, callout, glide, overlays, focus handling, titles and the polish are checked by looking and with critique and audit.
- **Stage 5 keeps the one seam and adds few tests.** The scene read is tested through the event state's public actions, in the glossary's words: "each venue that fits Ana's event has a Venue twin"; "a venue without a Venue twin reads as not scanned"; "applying the Guardian's tip makes the speakers the Small system"; "a removed feature leaves the scene and an added one joins it, or is listed as not in 3D"; "every feature in the plan is either in the scene or listed as not in 3D". The Tour script tests keep passing (step 6 adds no actions). The 3D rendering, camera, views, lights, people tokens, selection and fallback are checked by looking, and with Impeccable critique and audit at the end of the stage.
- **Stage 6 adds no seam and almost no tests (Antonio: speed first).** Site pages are content, checked by looking. If a page computes a number (for example the Pricing worked example), that calculation is a small pure function tested directly; otherwise no new tests. Existing tests must keep passing; code review stays light.
- **Stage 7 adds no seam and no tests (Antonio: time first).** The Hero world is motion and drawing, with no event state and no number logic; it is checked by eye in headless Chrome at desktop and phone sizes, including reduced motion and the off-screen pause. If a pure helper with real logic appears (for example the isometric projection or the cycle's beat timings), a small direct test is allowed but not required. The existing tests must keep passing.
- **Stage 8 adds no seam and no tests (Antonio: time first).** Hero 2.0, the Founding memo and its PDF are drawing and content, checked by eye in headless Chrome at desktop and phone sizes (including reduced motion, the pause button and the PDF's pages) and by the Impeccable critique. A small direct test is allowed only if a pure helper with real logic appears (for example the rally's ball path or the beat timings). The existing tests must keep passing.
- **Stage 10 adds no seam and no tests (agreed with Antonio).** The film is motion and sound, checked by eye: a middle frame of every shot, then the full render, then the film band on the built Site. The film's project sits outside the Site's tests and build; the Site's existing tests must keep passing after the film band changes. A small direct test is allowed, not required, for a beat-grid helper (a bar and beat to a frame number).
- **Prior art.** The event state tests and the Tour script tests already in the repo (Vitest, ADR 0001) are the pattern for every new test.

## Out of Scope

- The Supplier view (Marcos) and its sign-in option: a future idea, only if time allows.
- Until stage 5: the 3D Studio itself (only its "coming soon" entry).
- In stage 6: the Hero world and GSAP / Lenis scroll storytelling (stage 7); Demo screenshots or frozen Platform components on the Site; new Platform stubs for features only the Site describes; a live 3D canvas on the Site; real logos or recognisable real people in images; Careers, Press or Legal pages; real API docs or keys; changes to the brand film or its files.
- In stage 3: the animated Hero world and scroll animations, a Platform sidebar, the search input and filter pills, dark mode (not planned at all), and any layout or content redesign.
- In stage 4: the Hero world (stage 7) and the landing structure (stage 6); the intro clip's design (a separate session); the 3D Studio itself (stage 5); real Ticketing; the Planner as a screen (the Agents timeline stands in); "Plan it again" (coming soon); Bash plans in the Demo (Site Pricing page, stage 6); real venue names, or photos of real businesses without their permission; any image API.
- In release 4c: jumping straight to any Tour step (critique 4a F20; Back and Next are enough); the "card growing into its page" transition; a Wallet balance ticker in the time jump; the intro clip's design (its accessibility is in).
- In stage 5: the Infrastructure layer (power, exits, feasibility checks; only a disabled toggle), walk mode, dragging or editing the layout, sunset, comments from venues and suppliers, people with faces or motion, realistic textures or downloaded 3D models, Venue twins for venues that do not fit Ana's event, a live 3D canvas in the Studio preview card.
- In stage 7: scroll-driven animation, Lenis or ScrollTrigger anywhere on the Site; characters or figures in the Hero world; more than four scenes; interaction with the world (hover, click, drag); sound; reading the event state; changes to the hero copy or to other Site pages.
- In stage 8: new Platform features or screens; characters or figures in the Hero world (people stay dots); image textures or AI-made images in the Hero world; interaction with the world beyond pause / play; a fifth scene; partner logos; claims that the Platform does things it does not show beyond the memo's 2035 vision; changes to the brand film; a full mobile redesign of the Platform, Tour or 3D Studio; the stage 9 submission itself (the list of AI tools, the process video).
- In stage 10: changes to the Platform, the Tour or other Site pages; faces or recurring characters in the film; any paid service or credit; a film longer than 75 s or above 720p; real company logos or footage from other companies' films in the film.
- Tours for other personas (Lucas, Fernanda) and other events.
- Any backend, real payments, real authentication, real Agents or a real API.
- Ticketing beyond a "not used for this event" state.

## Further Notes

- Vocabulary follows `GLOSSARY.md`: Demo, Site, Platform, Tour, Choice point, Workspace home, Agent's draft, Event overview, Studio preview, Guardian, Event feature, Feature status, Standard contract, Payment status, Sinal, Wallet, Payment rule, Payment mode, Ops centre, Agent, Hero world; added in stage 4: Action point, Event phase, Next step, Marketplace (replaces Feature marketplace), Package, Mandate, Bash plan, Supplier commission, and the Included Payment status; added in stage 5: 3D Studio, Venue twin; added in stage 8: Founding memo. Stage 10 adds no term.
- **Stage 2 (tracer bullet) builds a rough version of all of this.** Plain HTML with minimal CSS; placeholder data in one data file, separate from the rules ("Venue A / B / C", "Sound: Large / Small", round prices near R$130k, no photos); the screens the Tour visits that are not designed yet are bare pages printing the event state; the intro clip is a text pop-up with Replay; the time jump is a plain "6 weeks later" message; the party night (run sheet, check-in count, live alert) and the ratings are static text; Play advances every 6 seconds. The event state rules are complete and tested from stage 2. The Site is a stub Home with its navigation bar ("coming soon" pages), "Open Bash" and the link back.
- The founding document and `docs/bash-summary.md` were updated to match the sinal model (no timed refundable holds). Their brand sections (cobalt, coral, teal, Archivo, Inter) are replaced by the stage 3 brand at the end of stage 3.
- **Design references.**
  - *Site:* party.animade.tv (isometric world, funny characters, the blues); califa.github.io/swarm-site and surfsky.github.io/swarm-cursors-js/demo (swarm cursor motion); awwwards-style scroll storytelling. On Refero Styles: Agence Foudre (main: oversized display type anchored to a corner, sections filling the viewport, flat surfaces, whitespace, colour as an exclamation), Dayos (floating pill nav, move from the first section to the rest), MindMarket (hero bleeding into the next section), Flayks (full-bleed bands, asymmetric titles, background shifting between sections), Zapier (product screens in contained cards, simple geometric diagrams, restricted palette).
  - *Platform only:* Linear (calm, precise density, tables), Stripe (money and trust, tables), a pinch of Partiful (party energy in key moments), and Cycle on Refero Styles (component patterns only, not its colours or fonts: filled plus ghost buttons, sidebar items, search and filter pills, tinted pill badges, white cards on a light canvas).
  - In every case Bash's own palette, fonts and decisions win.
