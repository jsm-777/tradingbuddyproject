-- ─── LEVEL 1: MARKET STRUCTURE ───────────────────────────────────────────────

insert into concepts (level_id, slug, title, definition, milestones, sort_order) values

(1, 'supply-shelf', 'Supply Shelf',
'A horizontal price level where significant selling pressure exists — many sellers are waiting at this level.

**The WHY:** When price rallies up to a supply shelf, sellers step in and stop it. Retail traders call this "resistance." But smart money knows something bigger: if price breaks ABOVE the supply shelf, it will explode upward — because all those sell orders have been consumed. That void of sellers means nothing standing in the way.

**In Practice:**
- Price rallies to $100
- Supply shelf at $100 (lots of sellers here)
- Price bounces down
- The next rally should target above $100 — to stop out those sellers and clear the shelf',
'[
  {"id":"define","label":"Define in your own words","points":10,"type":"text","prompt":"What is a supply shelf? Explain it like you''re teaching someone who''s never heard of it."},
  {"id":"smart-money","label":"Why smart money cares","points":10,"type":"text","prompt":"Explain what happens ABOVE a supply shelf. Why does breaking through it lead to explosive moves? What does smart money do around supply shelves?"},
  {"id":"chart","label":"Find a real chart example","points":5,"type":"image","prompt":"Upload a screenshot of a real chart showing a supply shelf. Mark where it is and what happened."},
  {"id":"bonus","label":"Bonus: Price breaks above","points":5,"type":"text","prompt":"What happens when price BREAKS ABOVE a supply shelf? Walk through the mechanics of why price moves fast after a breakout."}
]'::jsonb,
1),

(1, 'liquidity-pool', 'Liquidity Pool',
'A price level where a large cluster of buy or sell orders are waiting to be filled. Like a magnet for price.

**The WHY:** Smart money places orders at key levels — round numbers, previous highs/lows, obvious support zones. Retail traders pile their stops below support. When price drifts toward that level, it''s moving toward "liquidity" — a pool of trades waiting to execute. Smart money knows exactly where these pools are and intentionally drives price toward them to fill their own large orders.

**In Practice:**
- Previous low: $98
- Lots of buy orders sitting at $98 (the "pool")
- Price drops toward $98, triggering those buys
- Price bounces sharply because the liquidity was consumed — fuel is gone',
'[
  {"id":"define","label":"Define in your own words","points":10,"type":"text","prompt":"What is a liquidity pool? Where do they form and why?"},
  {"id":"psychology","label":"Explain the psychology","points":10,"type":"text","prompt":"Who is sitting at liquidity pools and WHY? Walk through the perspective of retail traders AND smart money at a liquidity pool."},
  {"id":"chart","label":"Find a real chart example","points":5,"type":"image","prompt":"Find a chart where price swept a liquidity pool (a previous high or low) and then reversed. Upload it."},
  {"id":"bonus","label":"Bonus: Spot a liquidity trap","points":5,"type":"text","prompt":"Describe how you''d identify a liquidity trap in real-time. What clues on the chart tell you price is hunting liquidity?"}
]'::jsonb,
2),

(1, 'gap-up', 'Gap Up',
'Price opens significantly higher than the previous day''s close, leaving an empty void/gap in the chart.

**The WHY:** Something big happened overnight — earnings, news, sentiment shift. A gap up signals sudden bullish momentum. BUT: that void (the gap) often gets "filled" later, meaning price comes back down to trade through the empty space. Why? Smart money watches to see if retail chased the gap at the open. If they did, smart money engineers a pullback to flush them out — stopping them out before the real move continues.

**In Practice:**
- Stock closes at $100
- Earnings beat overnight → opens at $105 (gap up)
- The gap void: $100–$105 (never traded through)
- Later: price pulls back to $102, partially filling the gap
- Retail who chased the open at $105 get stopped out at $101',
'[
  {"id":"define","label":"Define in your own words","points":10,"type":"text","prompt":"What is a gap up? What creates it and what does it look like on a chart?"},
  {"id":"gap-fill","label":"Explain gap filling","points":10,"type":"text","prompt":"What is gap filling? Why do gaps often get filled? Who does the filling and why does smart money engineer it?"},
  {"id":"chart","label":"Find a gap up on a chart","points":5,"type":"image","prompt":"Find a real chart showing a gap up. Bonus if you can show the gap getting filled. Upload it."},
  {"id":"bonus","label":"Bonus: FOMO and gaps","points":5,"type":"text","prompt":"Explain how FOMO (fear of missing out) plays into gap ups. Who gets trapped and how?"}
]'::jsonb,
3),

(1, 'engineered-buying', 'Engineered Buying',
'Smart money (large institutions) deliberately moving price to trigger retail traders'' stop-losses or FOMO, then reversing for profit.

**The WHY:** Retail traders cluster their stops at obvious levels — below round numbers, below obvious support. Smart money knows exactly where these stops are. They push price toward those levels, triggering a cascade of stop-losses and panic selling. Once the stops are cleared (liquidity consumed), there''s less resistance. They reverse and push price in the real direction. What looked like a breakdown was actually a setup.

**In Practice:**
- Support at $100, retail stops clustered at $99
- Smart money pushes price down to $98 (stops triggered, panic ensues)
- All those stop-sell orders fill smart money''s buy orders
- Once stops are gone: price rallies back to $105
- Retail who got stopped out at $99 missed the entire move up',
'[
  {"id":"define","label":"Define in your own words","points":10,"type":"text","prompt":"What is engineered buying (or engineered selling)? Who does it and what''s the point?"},
  {"id":"stop-hunt","label":"Explain stop hunting","points":10,"type":"text","prompt":"Walk through stop hunting step by step. Where are retail stops? How does smart money use them? What does it look like on a chart?"},
  {"id":"chart","label":"Find an engineered move","points":5,"type":"image","prompt":"Find a chart showing a fake move down (or up) that reversed hard. That''s likely engineered. Upload it and explain."},
  {"id":"bonus","label":"Bonus: Predict the reversal","points":5,"type":"text","prompt":"After stops are hunted, what signals tell you the reversal is coming? How do you position for the real move?"}
]'::jsonb,
4),

(1, 'dynamic-support', 'Dynamic Support',
'Support that moves with price action over time — unlike static horizontal lines, dynamic support shifts as new price data comes in.

**The WHY:** Static support (a fixed horizontal line) is easy to see and easy to fake out. Dynamic support — like the 200-day moving average or a rising trendline — moves because it''s calculated from recent price. Institutions actively use moving averages as decision points. When price touches the 200MA, big funds make buy/sell decisions there. That creates real support. And when price closes BELOW a major moving average, it''s a signal that the trend has broken.

**In Practice:**
- 200-day moving average is at $102 today
- Tomorrow it shifts to $102.50 (as today''s price gets included)
- Price pulls back to the 200MA → bounces (dynamic support held)
- If price closes below the 200MA → trend is officially broken',
'[
  {"id":"define","label":"Define in your own words","points":10,"type":"text","prompt":"What is dynamic support? How is it different from a regular support level?"},
  {"id":"vs-static","label":"Dynamic vs static support","points":10,"type":"text","prompt":"Compare dynamic support to static support. When does each matter? Which is harder to fake?"},
  {"id":"chart","label":"Find a moving average bounce","points":5,"type":"image","prompt":"Find a chart where price bounced off a moving average (200MA, 50MA, etc.). Upload it and identify the dynamic support level."},
  {"id":"bonus","label":"Bonus: Trend break signal","points":5,"type":"text","prompt":"When does a close below the 200MA signal a trend break? What does that mean for your trading decisions?"}
]'::jsonb,
5);

-- ─── LEVEL 2: CANDLE PATTERNS ────────────────────────────────────────────────

insert into concepts (level_id, slug, title, definition, milestones, sort_order) values

(2, 'hammer', 'Hammer',
'A single candlestick pattern with a small body at the top and a long lower wick — shaped like a hammer. Signals a potential bullish reversal.

**The WHY:** The long lower wick shows that sellers drove price down hard during the candle, but buyers stepped in and pushed price back up to close near the open. That rejection of lower prices is bullish. Smart money was buying the dip. The longer the wick relative to the body, the stronger the signal.

**Best Context:** Hammer at the bottom of a downtrend, ideally near a support level or liquidity pool. Without context, a hammer is just a candle.',
'[
  {"id":"define","label":"Define in your own words","points":5,"type":"text","prompt":"Describe what a hammer looks like and what it signals. What makes it different from other candles?"},
  {"id":"psychology","label":"Understand the psychology","points":10,"type":"text","prompt":"Walk through what''s happening during a hammer candle. Who''s selling? Who''s buying? Who wins?"},
  {"id":"chart","label":"Find it on a chart","points":5,"type":"image","prompt":"Find a hammer candle on a real chart. Ideally at a key support level. Upload it."},
  {"id":"bonus","label":"Explain why it matters","points":10,"type":"text","prompt":"Why doesn''t a hammer work in isolation? What context makes a hammer a high-conviction signal?"}
]'::jsonb,
1),

(2, 'engulfing', 'Engulfing Candle',
'A two-candle pattern where the second candle''s body completely "engulfs" the first. Bullish engulfing = green candle swallows a red. Bearish engulfing = red candle swallows a green.

**The WHY:** The first candle represents one side winning. The second candle shows a complete reversal of that pressure — the new side came in so strong they covered ALL the previous candle''s range and then some. It''s a momentum shift. Institutions often step in at key levels with large enough orders to create engulfing candles.',
'[
  {"id":"define","label":"Define in your own words","points":5,"type":"text","prompt":"What is an engulfing candle? Describe both the bullish and bearish versions."},
  {"id":"psychology","label":"Understand the psychology","points":10,"type":"text","prompt":"What does an engulfing candle reveal about the battle between buyers and sellers? What shifted between the two candles?"},
  {"id":"chart","label":"Find it on a chart","points":5,"type":"image","prompt":"Find a bullish or bearish engulfing pattern on a real chart. Upload it."},
  {"id":"bonus","label":"Explain why it matters","points":10,"type":"text","prompt":"When is an engulfing candle most powerful? What surrounding conditions make it a high-probability signal?"}
]'::jsonb,
2),

(2, 'doji', 'Doji',
'A candle where the open and close are nearly identical, resulting in almost no body — just wicks. Signals indecision in the market.

**The WHY:** Neither buyers nor sellers were able to gain ground. The session ended right where it started. That indecision is significant at key levels — if a doji forms at resistance, it says buyers couldn''t push through. At support, it says sellers couldn''t push down. Often precedes a reversal.',
'[
  {"id":"define","label":"Define in your own words","points":5,"type":"text","prompt":"What is a doji? What does it look like and what does it mean?"},
  {"id":"psychology","label":"Understand the psychology","points":10,"type":"text","prompt":"What is the market telling you when a doji forms? Why does indecision matter at key levels?"},
  {"id":"chart","label":"Find it on a chart","points":5,"type":"image","prompt":"Find a doji at a significant level (support, resistance, or a trend extreme). Upload it."},
  {"id":"bonus","label":"Explain why it matters","points":10,"type":"text","prompt":"A doji by itself isn''t a trade signal. Explain what you need to see AFTER a doji to confirm a move."}
]'::jsonb,
3),

(2, 'morning-star', 'Morning Star',
'A three-candle bullish reversal pattern: a large bearish candle, followed by a small indecision candle (gapping down), then a large bullish candle.

**The WHY:** The first candle shows bears in control. The small middle candle shows uncertainty — bears are losing momentum. The third candle confirms bulls have taken over. Together, they paint a picture of a power transfer from sellers to buyers. This is one of the highest-conviction reversal patterns.',
'[
  {"id":"define","label":"Define in your own words","points":5,"type":"text","prompt":"Describe the Morning Star pattern — what are the three candles and what does each one mean?"},
  {"id":"psychology","label":"Understand the psychology","points":10,"type":"text","prompt":"Walk through the three-candle story. Who has power in candle 1? What happens in candle 2? What does candle 3 confirm?"},
  {"id":"chart","label":"Find it on a chart","points":5,"type":"image","prompt":"Find a Morning Star pattern on a real chart. Upload it."},
  {"id":"bonus","label":"Explain why it matters","points":10,"type":"text","prompt":"What context makes a Morning Star especially powerful? Where in a trend would you want to see it?"}
]'::jsonb,
4),

(2, 'evening-star', 'Evening Star',
'A three-candle bearish reversal pattern: a large bullish candle, followed by a small indecision candle (gapping up), then a large bearish candle. The opposite of the Morning Star.

**The WHY:** Bulls were dominant, then lost momentum (the small candle), then bears completely took over. It''s a signal that a top may be forming. Often forms at resistance levels, supply shelves, or after extended uptrends.',
'[
  {"id":"define","label":"Define in your own words","points":5,"type":"text","prompt":"Describe the Evening Star pattern — what are the three candles?"},
  {"id":"psychology","label":"Understand the psychology","points":10,"type":"text","prompt":"Tell the story of the three candles from the perspective of bulls and bears. When does the shift happen?"},
  {"id":"chart","label":"Find it on a chart","points":5,"type":"image","prompt":"Find an Evening Star pattern on a real chart. Upload it."},
  {"id":"bonus","label":"Explain why it matters","points":10,"type":"text","prompt":"How does an Evening Star at a supply shelf change your conviction? Walk through how you''d use it in a trade setup."}
]'::jsonb,
5);
