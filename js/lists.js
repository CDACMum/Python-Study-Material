// 📋📋📋 PYTHON LISTS – ULTIMATE COMPREHENSIVE GUIDE 📋📋📋
// The most detailed, beginner-friendly guide to Python Lists!
// Featuring: Liam's Music App, 6 Sections, SVG Diagrams, 20 Exercises!

var lists = {
    title: "Python Lists – Complete Mastery",
    description: "Master Python Lists with Liam's Music App!",
    breadcrumb: ["Data Structures", "Lists"],

    sections: [

        // ─── SECTION 1: INTRO ─────────────────────────────────────
        {
            id: "lists-story-intro",
            title: "🎵 Liam's Music App – Introduction to Lists",
            content: `
                <h3>🎵 Liam's Music App – Why We Need Lists!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎵</div>
                        <h4 class="beginner-tip-title">Meet Liam – Building a Music App in Python!</h4>
                    </div>
                    <p style="font-size:18px;line-height:1.9;color:var(--text-primary);">
                        Liam is a 19-year-old music lover building his own Spotify-style app in Python.
                        He quickly realised: storing songs one by one in separate variables is a nightmare!
                    </p>
                    <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# Bad approach - one variable per song:
song1 = "Bohemian Rhapsody"
song2 = "Hotel California"
song3 = "Stairway to Heaven"
# What if he has 1000 songs? 1000 variables?! Problem!</pre>
                    <p style="font-size:17px;line-height:1.9;color:var(--text-primary);margin-top:10px;">
                        <strong>The solution: Python Lists!</strong> One variable holds everything,
                        in order, and you can change it any time.
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🎵 What Is a List? — Visual Anatomy</h4>
                    <svg viewBox="0 0 900 480" style="max-width:100%;height:auto;">
                        <rect width="900" height="480" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">Python List – Complete Anatomy</text>
                        <text x="450" y="60" text-anchor="middle" fill="#94a3b8" font-size="14">playlist = ["Bohemian Rhapsody", "Hotel California", "Stairway to Heaven", "Imagine"]</text>

                        <rect x="50"  y="85" width="180" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <rect x="250" y="85" width="180" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <rect x="450" y="85" width="180" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <rect x="650" y="85" width="180" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>

                        <text x="140" y="122" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Bohemian</text>
                        <text x="140" y="140" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Rhapsody</text>
                        <text x="340" y="131" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Hotel California</text>
                        <text x="540" y="122" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Stairway to</text>
                        <text x="540" y="140" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Heaven</text>
                        <text x="740" y="131" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Imagine</text>

                        <text x="140" y="82" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">Index 0</text>
                        <text x="340" y="82" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">Index 1</text>
                        <text x="540" y="82" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">Index 2</text>
                        <text x="740" y="82" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">Index 3</text>

                        <text x="140" y="178" text-anchor="middle" fill="#ef4444" font-size="13">Index -4</text>
                        <text x="340" y="178" text-anchor="middle" fill="#ef4444" font-size="13">Index -3</text>
                        <text x="540" y="178" text-anchor="middle" fill="#ef4444" font-size="13">Index -2</text>
                        <text x="740" y="178" text-anchor="middle" fill="#ef4444" font-size="13">Index -1</text>

                        <rect x="50" y="200" width="800" height="255" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="228" text-anchor="middle" fill="#818cf8" font-size="18" font-weight="bold">4 Key Properties of Python Lists</text>

                        <rect x="80" y="242" width="180" height="190" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="170" y="270" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">Ordered</text>
                        <text x="170" y="295" text-anchor="middle" fill="#e2e8f0" font-size="12">Items stay in</text>
                        <text x="170" y="313" text-anchor="middle" fill="#e2e8f0" font-size="12">the order you</text>
                        <text x="170" y="331" text-anchor="middle" fill="#e2e8f0" font-size="12">put them in.</text>
                        <text x="170" y="355" text-anchor="middle" fill="#f59e0b" font-size="11">Index 0 is</text>
                        <text x="170" y="373" text-anchor="middle" fill="#f59e0b" font-size="11">always first!</text>

                        <rect x="285" y="242" width="180" height="190" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="375" y="270" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">Mutable</text>
                        <text x="375" y="295" text-anchor="middle" fill="#e2e8f0" font-size="12">You CAN change,</text>
                        <text x="375" y="313" text-anchor="middle" fill="#e2e8f0" font-size="12">add, remove,</text>
                        <text x="375" y="331" text-anchor="middle" fill="#e2e8f0" font-size="12">or edit items.</text>
                        <text x="375" y="355" text-anchor="middle" fill="#f59e0b" font-size="11">Unlike tuples</text>
                        <text x="375" y="373" text-anchor="middle" fill="#f59e0b" font-size="11">which are fixed!</text>

                        <rect x="490" y="242" width="180" height="190" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="580" y="270" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">Indexed</text>
                        <text x="580" y="295" text-anchor="middle" fill="#e2e8f0" font-size="12">Access any item</text>
                        <text x="580" y="313" text-anchor="middle" fill="#e2e8f0" font-size="12">by position.</text>
                        <text x="580" y="331" text-anchor="middle" fill="#e2e8f0" font-size="12">Start at 0!</text>
                        <text x="580" y="355" text-anchor="middle" fill="#f59e0b" font-size="11">list[0] = first</text>
                        <text x="580" y="373" text-anchor="middle" fill="#f59e0b" font-size="11">list[-1] = last</text>

                        <rect x="695" y="242" width="125" height="190" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="758" y="270" text-anchor="middle" fill="#ec4899" font-size="14" font-weight="bold">Mixed</text>
                        <text x="758" y="295" text-anchor="middle" fill="#e2e8f0" font-size="12">Any type!</text>
                        <text x="758" y="313" text-anchor="middle" fill="#e2e8f0" font-size="12">str, int,</text>
                        <text x="758" y="331" text-anchor="middle" fill="#e2e8f0" font-size="12">float, bool,</text>
                        <text x="758" y="349" text-anchor="middle" fill="#e2e8f0" font-size="12">even other</text>
                        <text x="758" y="367" text-anchor="middle" fill="#e2e8f0" font-size="12">lists!</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# LIAM'S MUSIC APP - LISTS INTRODUCTION

print("=" * 65)
print("🎵 LIAM'S MUSIC APP – PYTHON LISTS INTRO")
print("=" * 65)
print()

# The LIST way!
playlist = ["Bohemian Rhapsody", "Hotel California",
            "Stairway to Heaven", "Imagine", "Let It Be"]

print(f"Playlist: {playlist}")
print(f"Type: {type(playlist)}")
print(f"Songs: {len(playlist)}")
print()

# Indexing
print("ACCESSING SONGS:")
print(f"  First:    playlist[0]  = {playlist[0]}")
print(f"  Second:   playlist[1]  = {playlist[1]}")
print(f"  Last:     playlist[-1] = {playlist[-1]}")
print(f"  2nd Last: playlist[-2] = {playlist[-2]}")
print()

# Lists can hold mixed types
mixed = ["Liam", 19, 3.14, True, None, [1, 2, 3]]
print(f"Mixed list: {mixed}")
print()

print("KEY PROPERTIES:")
print(f"  Ordered:    Yes — items stay in order")
print(f"  Mutable:    Yes — can add/remove/change")
print(f"  Indexed:    Yes — access by position (starts at 0)")
print(f"  Duplicates: Allowed!")`,
                explanation: `🎵 <strong>Lists Introduction Complete!</strong><br><br>

<strong>What Is a List?</strong><br>
• Ordered collection of items<br>
• Index starts at <strong>0</strong> (not 1!)<br>
• Negative index counts from end<br>
• Can hold any data type, even mixed<br><br>

<strong>Liam's Insight:</strong><br>
"One list beats a thousand variables!" 🎵`
            }
        },

        // ─── SECTION 2: CREATING LISTS ────────────────────────────
        {
            id: "creating-lists",
            title: "🏗️ Creating Lists – All Methods",
            content: `
                <h3>🏗️ Creating Lists – Every Way Possible</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Python gives you multiple ways to create lists. Liam uses them all!
                </p>

                <div class="visual-container">
                    <h4>🏗️ All Ways to Create a List</h4>
                    <svg viewBox="0 0 900 520" style="max-width:100%;height:auto;">
                        <rect width="900" height="520" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">5 Ways to Create Python Lists</text>

                        <rect x="50" y="55" width="380" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="240" y="83" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">1. Square Bracket Literal</text>
                        <text x="70" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">songs = ["Song A", "Song B", "Song C"]</text>
                        <text x="70" y="135" fill="#94a3b8" font-size="12">Most common. Write items directly in [ ]</text>

                        <rect x="470" y="55" width="380" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="660" y="83" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">2. list() Constructor</text>
                        <text x="490" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">songs = list()          # empty</text>
                        <text x="490" y="130" fill="#e2e8f0" font-size="13" font-family="monospace">chars = list("abc")   # ['a','b','c']</text>

                        <rect x="50" y="175" width="380" height="100" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="240" y="203" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">3. range() Conversion</text>
                        <text x="70" y="230" fill="#e2e8f0" font-size="13" font-family="monospace">nums = list(range(5))   # [0,1,2,3,4]</text>
                        <text x="70" y="252" fill="#94a3b8" font-size="12">range(start, stop, step)</text>

                        <rect x="470" y="175" width="380" height="100" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="660" y="203" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">4. List Comprehension</text>
                        <text x="490" y="230" fill="#e2e8f0" font-size="13" font-family="monospace">evens = [x*2 for x in range(5)]</text>
                        <text x="490" y="252" fill="#94a3b8" font-size="12"># [0, 2, 4, 6, 8]</text>

                        <rect x="50" y="295" width="800" height="90" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="450" y="323" text-anchor="middle" fill="#8b5cf6" font-size="15" font-weight="bold">5. Repetition with *</text>
                        <text x="70" y="350" fill="#e2e8f0" font-size="13" font-family="monospace">zeros   = [0] * 5          # [0, 0, 0, 0, 0]</text>
                        <text x="70" y="372" fill="#e2e8f0" font-size="13" font-family="monospace">doubled = [1, 2] * 3       # [1, 2, 1, 2, 1, 2]</text>

                        <rect x="50" y="405" width="380" height="90" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="240" y="433" text-anchor="middle" fill="#06b6d4" font-size="15" font-weight="bold">Empty List</text>
                        <text x="70" y="460" fill="#e2e8f0" font-size="13" font-family="monospace">queue = []       # start fresh</text>
                        <text x="70" y="480" fill="#e2e8f0" font-size="13" font-family="monospace">queue = list()   # same thing</text>

                        <rect x="470" y="405" width="380" height="90" fill="#1e293b" stroke="#f97316" stroke-width="3" rx="10"/>
                        <text x="660" y="433" text-anchor="middle" fill="#f97316" font-size="15" font-weight="bold">Nested Lists (2D)</text>
                        <text x="490" y="460" fill="#e2e8f0" font-size="13" font-family="monospace">grid = [[1,2,3],[4,5,6],[7,8,9]]</text>
                        <text x="490" y="480" fill="#e2e8f0" font-size="13" font-family="monospace">grid[1][2]  is  6</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>List Comprehension — Python's Superpower!</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Structure: [expression FOR item IN iterable IF condition]

# Without comprehension (old way)
squares = []
for x in range(1, 6):
    squares.append(x ** 2)
# [1, 4, 9, 16, 25]

# WITH comprehension (Pythonic!)
squares = [x ** 2 for x in range(1, 6)]
# [1, 4, 9, 16, 25]  — same result, one line!

# With condition (filter)
even_squares = [x**2 for x in range(1, 11) if x % 2 == 0]
# [4, 16, 36, 64, 100]

# Liam's use: song names longer than 10 chars
long_songs = [s for s in playlist if len(s) > 10]</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# CREATING LISTS – ALL METHODS

print("=" * 65)
print("🏗️  ALL WAYS TO CREATE A LIST")
print("=" * 65)
print()

# 1. Literal
print("1. LITERAL:")
songs = ["Bohemian Rhapsody", "Hotel California", "Imagine"]
print(f"   {songs}")

# 2. list() constructor
print("2. list() CONSTRUCTOR:")
from_str   = list("abc")
from_range = list(range(5))
print(f"   from string: {from_str}")
print(f"   from range:  {from_range}")

# 3. range() variants
print("3. range() VARIANTS:")
print(f"   range(5):       {list(range(5))}")
print(f"   range(1,10,2):  {list(range(1, 10, 2))}")
print(f"   range(10,0,-2): {list(range(10, 0, -2))}")

# 4. Repetition
print("4. REPETITION:")
print(f"   [0]*5   = {[0]*5}")
print(f"   [1,2]*3 = {[1,2]*3}")

# 5. List comprehension
print("5. LIST COMPREHENSION:")
squares = [x**2 for x in range(1, 6)]
evens   = [x for x in range(20) if x % 2 == 0]
upper   = [s.upper() for s in songs]
print(f"   squares: {squares}")
print(f"   evens:   {evens}")
print(f"   UPPER:   {upper}")

# 6. Nested
print("6. NESTED (2D GRID):")
grid = [[i*3 + j for j in range(1,4)] for i in range(3)]
for row in grid:
    print(f"   {row}")
print(f"   grid[1][2] = {grid[1][2]}")`,
                explanation: `🏗️ <strong>List Creation Mastered!</strong><br><br>

<strong>5 Methods:</strong><br>
• <code>[]</code> — Literal (most common)<br>
• <code>list()</code> — Constructor<br>
• <code>list(range())</code> — Numeric ranges<br>
• <code>[x for x in ...]</code> — Comprehension<br>
• <code>[0] * n</code> — Repetition<br><br>

<strong>Liam's Fav:</strong><br>
"Comprehensions are magic — one line!" 🎵`
            }
        },

        // ─── SECTION 3: INDEXING & SLICING ───────────────────────
        {
            id: "indexing-slicing",
            title: "🎯 Indexing & Slicing – Accessing Items",
            content: `
                <h3>🎯 Indexing & Slicing – Getting the Items You Need</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Indexing gets one item. Slicing gets a range of items.
                    Both are essential for navigating Liam's playlists!
                </p>

                <div class="visual-container">
                    <h4>🎯 Indexing and Slicing Visual Guide</h4>
                    <svg viewBox="0 0 900 560" style="max-width:100%;height:auto;">
                        <rect width="900" height="560" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Indexing and Slicing: playlist = ["A","B","C","D","E","F"]</text>

                        <rect x="50"  y="55" width="120" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <rect x="185" y="55" width="120" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <rect x="320" y="55" width="120" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <rect x="455" y="55" width="120" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <rect x="590" y="55" width="120" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <rect x="725" y="55" width="120" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>

                        <text x="110"  y="92" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">"A"</text>
                        <text x="245"  y="92" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">"B"</text>
                        <text x="380"  y="92" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">"C"</text>
                        <text x="515"  y="92" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">"D"</text>
                        <text x="650"  y="92" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">"E"</text>
                        <text x="785"  y="92" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">"F"</text>

                        <text x="110"  y="52" text-anchor="middle" fill="#f59e0b" font-size="12">[0]  [-6]</text>
                        <text x="245"  y="52" text-anchor="middle" fill="#f59e0b" font-size="12">[1]  [-5]</text>
                        <text x="380"  y="52" text-anchor="middle" fill="#f59e0b" font-size="12">[2]  [-4]</text>
                        <text x="515"  y="52" text-anchor="middle" fill="#f59e0b" font-size="12">[3]  [-3]</text>
                        <text x="650"  y="52" text-anchor="middle" fill="#f59e0b" font-size="12">[4]  [-2]</text>
                        <text x="785"  y="52" text-anchor="middle" fill="#f59e0b" font-size="12">[5]  [-1]</text>

                        <text x="450" y="150" text-anchor="middle" fill="#818cf8" font-size="17" font-weight="bold">Slicing: [start : stop : step]  (stop is EXCLUDED)</text>

                        <rect x="50" y="166" width="800" height="55" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="70" y="200" fill="#3b82f6" font-size="14" font-family="monospace">playlist[1:4]    gets ["B","C","D"]   index 1,2,3 — stop=4 excluded</text>

                        <rect x="50" y="231" width="800" height="55" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="70" y="265" fill="#f59e0b" font-size="14" font-family="monospace">playlist[:3]     gets ["A","B","C"]   from start up to index 3</text>

                        <rect x="50" y="296" width="800" height="55" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="70" y="330" fill="#ec4899" font-size="14" font-family="monospace">playlist[3:]     gets ["D","E","F"]   from index 3 to end</text>

                        <rect x="50" y="361" width="800" height="55" fill="#1e293b" stroke="#8b5cf6" stroke-width="2" rx="8"/>
                        <text x="70" y="395" fill="#8b5cf6" font-size="14" font-family="monospace">playlist[::2]    gets ["A","C","E"]   every 2nd item</text>

                        <rect x="50" y="426" width="800" height="55" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="70" y="460" fill="#10b981" font-size="14" font-family="monospace">playlist[::-1]   gets ["F","E","D","C","B","A"]  REVERSED!</text>

                        <rect x="50" y="491" width="800" height="55" fill="#1e293b" stroke="#f97316" stroke-width="2" rx="8"/>
                        <text x="70" y="525" fill="#f97316" font-size="14" font-family="monospace">playlist[-3:]    gets ["D","E","F"]   last 3 items</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Critical: Stop Index Is EXCLUDED!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
playlist = ["A", "B", "C", "D", "E"]
# playlist[1:4] gets items at index 1, 2, 3
#                              STOPS BEFORE index 4!

# Memory trick: think of positions as fence posts:
# | A | B | C | D | E |
# 0   1   2   3   4   5
# playlist[1:4] = from fence 1 to fence 4
# = ["B", "C", "D"]</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# INDEXING AND SLICING – LIAM'S PLAYLIST NAVIGATOR

playlist = ["Bohemian Rhapsody", "Hotel California",
            "Stairway to Heaven", "Imagine",
            "Let It Be", "Yesterday"]

print("=" * 65)
print("🎯 INDEXING AND SLICING DEMO")
print("=" * 65)
print(f"playlist = {playlist}")
print(f"Length   = {len(playlist)}")
print()

# INDEXING
print("INDEXING:")
print(f"  [0]  = {playlist[0]}")
print(f"  [2]  = {playlist[2]}")
print(f"  [-1] = {playlist[-1]}  (last)")
print(f"  [-2] = {playlist[-2]}  (2nd last)")
print()

# SLICING
print("SLICING [start:stop:step]:")
print(f"  [1:4]  = {playlist[1:4]}")
print(f"  [:3]   = {playlist[:3]}")
print(f"  [3:]   = {playlist[3:]}")
print(f"  [::2]  = {playlist[::2]}")
print(f"  [::-1] = {playlist[::-1]}")
print(f"  [-3:]  = {playlist[-3:]}")
print()

# EDITING via index
print("EDITING:")
playlist[1] = "Dark Side of the Moon"
print(f"  After playlist[1] = 'Dark Side...': {playlist[1]}")

# EDITING via slice
playlist[0:2] = ["Song X", "Song Y"]
print(f"  After playlist[0:2] = ['X','Y']: {playlist}")`,
                explanation: `🎯 <strong>Indexing and Slicing Mastered!</strong><br><br>

<strong>Indexing:</strong><br>
• <code>[0]</code> — first item<br>
• <code>[-1]</code> — last item<br><br>

<strong>Slicing [start:stop:step]:</strong><br>
• <code>[:3]</code> — first 3<br>
• <code>[3:]</code> — from 3 to end<br>
• <code>[::-1]</code> — reverse!<br>
• Stop is always <strong>excluded!</strong><br><br>

<strong>Liam's Tip:</strong><br>
"playlist[-3:] for last 3 songs!" 🎵`
            }
        },

        // ─── SECTION 4: LIST METHODS ──────────────────────────────
        {
            id: "list-methods",
            title: "🔧 List Methods – All 11 Explained",
            content: `
                <h3>🔧 List Methods – The Complete Toolkit</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Python lists come with 11 built-in methods. Master these and
                    you can do anything with a list!
                </p>

                <div class="visual-container">
                    <h4>🔧 All 11 List Methods – Visual Reference</h4>
                    <svg viewBox="0 0 900 780" style="max-width:100%;height:auto;">
                        <rect width="900" height="780" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">All 11 Python List Methods</text>

                        <rect x="50" y="50" width="800" height="58" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="80" y="80" fill="#10b981" font-size="15" font-weight="bold">.append(item)</text>
                        <text x="310" y="80" fill="#e2e8f0" font-size="13" font-family="monospace">["A","B"].append("C")  →  ["A","B","C"]  — Add to END</text>

                        <rect x="50" y="118" width="800" height="58" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="80" y="148" fill="#3b82f6" font-size="15" font-weight="bold">.insert(i, item)</text>
                        <text x="310" y="148" fill="#e2e8f0" font-size="13" font-family="monospace">["A","C"].insert(1,"B")  →  ["A","B","C"]  — Add at INDEX</text>

                        <rect x="50" y="186" width="800" height="58" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="80" y="216" fill="#f59e0b" font-size="15" font-weight="bold">.extend(iterable)</text>
                        <text x="310" y="216" fill="#e2e8f0" font-size="13" font-family="monospace">["A"].extend(["B","C"])  →  ["A","B","C"]  — Merge lists</text>

                        <rect x="50" y="254" width="800" height="58" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="8"/>
                        <text x="80" y="284" fill="#ef4444" font-size="15" font-weight="bold">.remove(item)</text>
                        <text x="310" y="284" fill="#e2e8f0" font-size="13" font-family="monospace">["A","B","C"].remove("B")  →  ["A","C"]  — By VALUE</text>

                        <rect x="50" y="322" width="800" height="58" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="80" y="352" fill="#ec4899" font-size="15" font-weight="bold">.pop(index=-1)</text>
                        <text x="310" y="352" fill="#e2e8f0" font-size="13" font-family="monospace">["A","B","C"].pop()  →  "C", list=["A","B"]  — Remove+return</text>

                        <rect x="50" y="390" width="380" height="58" fill="#1e293b" stroke="#8b5cf6" stroke-width="2" rx="8"/>
                        <text x="80" y="420" fill="#8b5cf6" font-size="15" font-weight="bold">.clear()</text>
                        <text x="230" y="420" fill="#e2e8f0" font-size="13" font-family="monospace">→ []  (empties list)</text>

                        <rect x="470" y="390" width="380" height="58" fill="#1e293b" stroke="#06b6d4" stroke-width="2" rx="8"/>
                        <text x="500" y="420" fill="#06b6d4" font-size="15" font-weight="bold">.copy()</text>
                        <text x="640" y="420" fill="#e2e8f0" font-size="13" font-family="monospace">→ new separate list</text>

                        <rect x="50" y="458" width="800" height="58" fill="#1e293b" stroke="#f97316" stroke-width="2" rx="8"/>
                        <text x="80" y="488" fill="#f97316" font-size="15" font-weight="bold">.index(item)</text>
                        <text x="310" y="488" fill="#e2e8f0" font-size="13" font-family="monospace">["A","B","C"].index("B")  →  1  — Find position</text>

                        <rect x="50" y="526" width="800" height="58" fill="#1e293b" stroke="#14b8a6" stroke-width="2" rx="8"/>
                        <text x="80" y="556" fill="#14b8a6" font-size="15" font-weight="bold">.count(item)</text>
                        <text x="310" y="556" fill="#e2e8f0" font-size="13" font-family="monospace">["A","B","A"].count("A")  →  2  — Count occurrences</text>

                        <rect x="50" y="594" width="800" height="58" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="8"/>
                        <text x="80" y="624" fill="#818cf8" font-size="15" font-weight="bold">.sort(reverse=False)</text>
                        <text x="310" y="624" fill="#e2e8f0" font-size="13" font-family="monospace">["C","A","B"].sort()  →  ["A","B","C"]  — In-place!</text>

                        <rect x="50" y="662" width="800" height="58" fill="#1e293b" stroke="#64748b" stroke-width="2" rx="8"/>
                        <text x="80" y="692" fill="#64748b" font-size="15" font-weight="bold">.reverse()</text>
                        <text x="310" y="692" fill="#e2e8f0" font-size="13" font-family="monospace">["A","B","C"].reverse()  →  ["C","B","A"]  — In-place!</text>

                        <rect x="50" y="730" width="800" height="40" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="450" y="755" text-anchor="middle" fill="#f59e0b" font-size="13">Built-ins: len(lst)  max(lst)  min(lst)  sum(lst)  sorted(lst) — returns NEW!</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>append vs extend — Critical Difference!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
songs = ["A", "B"]

# append ADDS the item as ONE element
songs.append(["C", "D"])   # ["A","B",["C","D"]] -- nested!

# extend MERGES the items in
songs = ["A", "B"]
songs.extend(["C", "D"])   # ["A","B","C","D"] -- flat!

# sort() vs sorted()
lst = [3,1,2]
lst.sort()         # modifies IN-PLACE, returns None
new = sorted(lst)  # returns NEW list, original unchanged</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# LIST METHODS – ALL 11 DEMONSTRATED

playlist = ["Bohemian Rhapsody", "Hotel California", "Imagine"]
print("Start:", playlist)
print()

# 1. append
playlist.append("Let It Be")
print(f"After .append('Let It Be'): {playlist}")

# 2. insert
playlist.insert(1, "Stairway to Heaven")
print(f"After .insert(1,'Stairway'): {playlist}")

# 3. extend
playlist.extend(["Yesterday", "Come Together"])
print(f"After .extend([...]): {playlist}")
print()

# 4. remove
playlist.remove("Imagine")
print(f"After .remove('Imagine'): {playlist}")

# 5. pop
removed = playlist.pop()
print(f"After .pop(): removed='{removed}', list={playlist}")
removed2 = playlist.pop(1)
print(f"After .pop(1): removed='{removed2}'")
print()

# 6. index
pos = playlist.index("Let It Be")
print(f".index('Let It Be') = {pos}")

# 7. count
test = ["a", "b", "a", "c", "a"]
print(f".count('a') in {test} = {test.count('a')}")
print()

# 8. sort
nums = [5, 2, 8, 1, 9, 3]
nums.sort()
print(f"After .sort(): {nums}")
nums.sort(reverse=True)
print(f"After .sort(reverse=True): {nums}")

original   = [5, 2, 8, 1]
new_sorted = sorted(original)
print(f"sorted() — original: {original}, new: {new_sorted}")
print()

# 9. reverse
playlist.reverse()
print(f"After .reverse(): {playlist}")
print()

# Built-ins
nums = [5, 2, 8, 1, 9]
print(f"len:{len(nums)} max:{max(nums)} min:{min(nums)} sum:{sum(nums)}")`,
                explanation: `🔧 <strong>All 11 Methods Mastered!</strong><br><br>

<strong>Add:</strong> <code>append</code> <code>insert</code> <code>extend</code><br>
<strong>Remove:</strong> <code>remove</code> <code>pop</code> <code>clear</code><br>
<strong>Find:</strong> <code>index</code> <code>count</code><br>
<strong>Reorder:</strong> <code>sort</code> <code>reverse</code><br>
<strong>Clone:</strong> <code>copy</code><br><br>

<strong>Key Difference:</strong><br>
<code>sort()</code> = in-place (no return)<br>
<code>sorted()</code> = new list! 🎵`
            }
        },

        // ─── SECTION 5: COMPREHENSIONS & ADVANCED ────────────────
        {
            id: "comprehensions-advanced",
            title: "⚡ Comprehensions, Looping & Advanced Patterns",
            content: `
                <h3>⚡ List Comprehensions, Looping and Advanced Patterns</h3>

                <div class="visual-container">
                    <h4>⚡ List Comprehension – Full Anatomy</h4>
                    <svg viewBox="0 0 900 380" style="max-width:100%;height:auto;">
                        <rect width="900" height="380" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">List Comprehension Anatomy</text>

                        <rect x="50" y="55" width="800" height="70" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="10"/>
                        <text x="450" y="88" text-anchor="middle" fill="#818cf8" font-size="17" font-family="monospace">[  expression  for  item  in  iterable  if  condition  ]</text>
                        <text x="450" y="112" text-anchor="middle" fill="#94a3b8" font-size="13">condition is optional — skip it to include everything</text>

                        <text x="155" y="148" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">expression</text>
                        <text x="155" y="166" text-anchor="middle" fill="#94a3b8" font-size="12">What to put</text>
                        <text x="155" y="182" text-anchor="middle" fill="#94a3b8" font-size="12">in the list</text>

                        <text x="380" y="148" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">for item in</text>
                        <text x="380" y="166" text-anchor="middle" fill="#94a3b8" font-size="12">Loop variable</text>
                        <text x="380" y="182" text-anchor="middle" fill="#94a3b8" font-size="12">and source</text>

                        <text x="590" y="148" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">iterable</text>
                        <text x="590" y="166" text-anchor="middle" fill="#94a3b8" font-size="12">List, range,</text>
                        <text x="590" y="182" text-anchor="middle" fill="#94a3b8" font-size="12">string, etc.</text>

                        <text x="795" y="148" text-anchor="middle" fill="#ec4899" font-size="14" font-weight="bold">if condition</text>
                        <text x="795" y="166" text-anchor="middle" fill="#94a3b8" font-size="12">Optional filter</text>
                        <text x="795" y="182" text-anchor="middle" fill="#94a3b8" font-size="12">(only keep if True)</text>

                        <rect x="50" y="200" width="380" height="160" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="240" y="228" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">No Filter (transform all)</text>
                        <text x="70" y="255" fill="#e2e8f0" font-size="13" font-family="monospace">[x**2 for x in range(5)]</text>
                        <text x="70" y="275" fill="#10b981" font-size="13" font-family="monospace">  [0, 1, 4, 9, 16]</text>
                        <text x="70" y="305" fill="#e2e8f0" font-size="13" font-family="monospace">[s.upper() for s in songs]</text>
                        <text x="70" y="325" fill="#10b981" font-size="13" font-family="monospace">  ["SONG A", "SONG B", ...]</text>

                        <rect x="470" y="200" width="380" height="160" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="660" y="228" text-anchor="middle" fill="#ec4899" font-size="14" font-weight="bold">With Filter (select some)</text>
                        <text x="490" y="255" fill="#e2e8f0" font-size="13" font-family="monospace">[x for x in range(10) if x%2==0]</text>
                        <text x="490" y="275" fill="#ec4899" font-size="13" font-family="monospace">  [0, 2, 4, 6, 8]</text>
                        <text x="490" y="305" fill="#e2e8f0" font-size="13" font-family="monospace">[s for s in songs if len(s) &gt; 5]</text>
                        <text x="490" y="325" fill="#ec4899" font-size="13" font-family="monospace">  songs with more than 5 chars</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">Looping and Advanced Patterns</h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Looping with enumerate and zip</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
playlist = ["Song A", "Song B", "Song C"]

# enumerate gives index + value
for i, song in enumerate(playlist, start=1):
    print(f"{i}. {song}")

# zip pairs two lists together
durations = [240, 367, 480]
for song, dur in zip(playlist, durations):
    mins = dur // 60
    secs = dur % 60
    print(f"{song} — {mins}:{secs:02d}")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Sorting with Key Functions</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
songs = ["Imagine", "Bohemian Rhapsody", "Let It Be", "Yesterday"]

# Sort by length
by_length = sorted(songs, key=len)

# Sort list of dicts
tracks = [
    {"title": "Imagine",   "plays": 900},
    {"title": "Yesterday", "plays": 1200},
]
by_plays = sorted(tracks, key=lambda t: t["plays"], reverse=True)</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# COMPREHENSIONS AND ADVANCED PATTERNS

songs = [
    {"title": "Bohemian Rhapsody", "artist": "Queen",   "plays": 1500, "duration": 354},
    {"title": "Hotel California",   "artist": "Eagles",  "plays": 1200, "duration": 391},
    {"title": "Stairway to Heaven", "artist": "Zeppelin","plays": 1800, "duration": 480},
    {"title": "Imagine",            "artist": "Lennon",  "plays":  900, "duration": 187},
    {"title": "Let It Be",          "artist": "Beatles", "plays": 2100, "duration": 243},
]

print("=" * 65)
print("⚡ LIAM'S ADVANCED PLAYLIST SYSTEM")
print("=" * 65)
print()

# Get all titles
titles = [s["title"] for s in songs]
print(f"All titles: {titles}")

# Filter: songs with >1000 plays
popular = [s["title"] for s in songs if s["plays"] > 1000]
print(f"Popular (>1000 plays): {popular}")

# Duration in mm:ss
durations = [f"{s['title']}: {s['duration']//60}:{s['duration']%60:02d}"
             for s in songs]
print()
print("Durations:")
for d in durations:
    print(f"  {d}")

# Sort by plays
print()
by_plays = sorted(songs, key=lambda s: s["plays"], reverse=True)
print("Top Songs by Plays:")
for i, s in enumerate(by_plays, 1):
    bar = "█" * (s["plays"] // 300)
    print(f"  {i}. {s['title']:<22} {s['plays']:>5} plays {bar}")

# Statistics using comprehension
all_plays = [s["plays"] for s in songs]
print()
print(f"Total plays: {sum(all_plays):,}")
print(f"Average:     {sum(all_plays)//len(all_plays)}")
print(f"Best:        {max(all_plays):,}")`,
                explanation: `⚡ <strong>Advanced List Patterns Mastered!</strong><br><br>

<strong>Comprehensions:</strong><br>
• Transform: <code>[f(x) for x in lst]</code><br>
• Filter: <code>[x for x in lst if cond]</code><br>
• Both: <code>[f(x) for x in lst if cond]</code><br><br>

<strong>Tools:</strong><br>
• <code>enumerate()</code> — index + value<br>
• <code>zip()</code> — two lists together<br>
• <code>sorted(key=...)</code> — custom sort<br><br>

<strong>Liam's App runs on these!</strong> 🎵`
            }
        },

        // ─── SECTION 6: COPYING & MUTABILITY ─────────────────────
        {
            id: "copying-mutability",
            title: "🔬 Mutability, Copying and Common Pitfalls",
            content: `
                <h3>🔬 Mutability, Copying and Common Pitfalls</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Lists are <strong>mutable</strong> and stored by <strong>reference</strong>.
                    This is the number 1 source of bugs for Python beginners!
                </p>

                <div class="visual-container">
                    <h4>🔬 Reference vs Copy – Critical Concept</h4>
                    <svg viewBox="0 0 900 400" style="max-width:100%;height:auto;">
                        <rect width="900" height="400" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">List Assignment – Reference, Not Copy!</text>

                        <rect x="50" y="55" width="380" height="310" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="12"/>
                        <text x="240" y="85" text-anchor="middle" fill="#ef4444" font-size="17" font-weight="bold">WRONG — Both point to same list!</text>
                        <text x="80" y="115" fill="#e2e8f0" font-size="13" font-family="monospace">a = ["Song1", "Song2"]</text>
                        <text x="80" y="137" fill="#e2e8f0" font-size="13" font-family="monospace">b = a       # just an alias!</text>
                        <text x="80" y="159" fill="#e2e8f0" font-size="13" font-family="monospace">b.append("Song3")</text>
                        <text x="80" y="181" fill="#ef4444" font-size="13" font-family="monospace">print(a)  # Song3 is in a too!</text>
                        <text x="80" y="225" fill="#f59e0b" font-size="12">Memory diagram:</text>
                        <text x="80" y="250" fill="#e2e8f0" font-size="12">a ─────────┐</text>
                        <text x="80" y="272" fill="#e2e8f0" font-size="12">            ├→ ["Song1","Song2"]</text>
                        <text x="80" y="294" fill="#e2e8f0" font-size="12">b ─────────┘</text>
                        <text x="80" y="335" fill="#94a3b8" font-size="12">Both a and b point to the</text>
                        <text x="80" y="355" fill="#94a3b8" font-size="12">SAME object in memory!</text>

                        <rect x="470" y="55" width="380" height="310" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="660" y="85" text-anchor="middle" fill="#10b981" font-size="17" font-weight="bold">RIGHT — Make a real copy!</text>
                        <text x="500" y="115" fill="#e2e8f0" font-size="13" font-family="monospace">a = ["Song1", "Song2"]</text>
                        <text x="500" y="137" fill="#e2e8f0" font-size="13" font-family="monospace">b = a.copy()    # real copy!</text>
                        <text x="500" y="159" fill="#e2e8f0" font-size="13" font-family="monospace">b.append("Song3")</text>
                        <text x="500" y="181" fill="#10b981" font-size="13" font-family="monospace">print(a)  # ["Song1","Song2"]</text>
                        <text x="500" y="203" fill="#10b981" font-size="13" font-family="monospace">print(b)  # has "Song3"</text>
                        <text x="500" y="245" fill="#f59e0b" font-size="12">Memory diagram:</text>
                        <text x="500" y="270" fill="#e2e8f0" font-size="12">a → ["Song1","Song2"]</text>
                        <text x="500" y="292" fill="#e2e8f0" font-size="12">b → ["Song1","Song2","Song3"]</text>
                        <text x="500" y="335" fill="#94a3b8" font-size="12">3 ways to copy:</text>
                        <text x="500" y="355" fill="#10b981" font-size="12">  a.copy()    a[:]    list(a)</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# MUTABILITY AND COPYING – CRITICAL CONCEPTS

print("=" * 65)
print("🔬 MUTABILITY AND REFERENCE VS COPY")
print("=" * 65)
print()

# THE REFERENCE TRAP
print("THE REFERENCE TRAP:")
a = ["Song1", "Song2"]
b = a           # NOT a copy — another name for same list!
b.append("Song3")
print(f"  a = {a}  <- also changed!")
print(f"  b = {b}")
print(f"  a is b: {a is b}  (same object!)")
print()

# THE FIX — 3 ways
print("THE COPIES (3 ways):")
original = ["Song1", "Song2"]

copy1 = original.copy()
copy2 = original[:]
copy3 = list(original)

copy1.append("NEW")
print(f"  original: {original}  (unchanged!)")
print(f"  copy1:    {copy1}")
print()

# NESTED LIST TRAP
print("NESTED LIST TRAP:")
import copy
nested = [["A", "B"], ["C", "D"]]
shallow = nested.copy()
deep    = copy.deepcopy(nested)

nested[0].append("X")
print(f"  original: {nested}")
print(f"  shallow:  {shallow}  <- ALSO changed!")
print(f"  deep:     {deep}     <- Safe!")
print()

# SAFE DEFAULT ARGUMENT PATTERN
print("SAFE PATTERN:")
def add_to_playlist(song, playlist=None):
    if playlist is None:
        playlist = []
    playlist.append(song)
    return playlist

p1 = add_to_playlist("Song A")
p2 = add_to_playlist("Song B")
print(f"  p1: {p1}")
print(f"  p2: {p2}  (independent!)")`,
                explanation: `🔬 <strong>Mutability Mastered!</strong><br><br>

<strong>The Golden Rule:</strong><br>
<code>b = a</code> → same object (alias!)<br>
<code>b = a.copy()</code> → independent copy<br><br>

<strong>3 Ways to Copy:</strong><br>
• <code>a.copy()</code><br>
• <code>a[:]</code><br>
• <code>list(a)</code><br><br>

<strong>Nested Lists:</strong><br>
Use <code>copy.deepcopy()</code> to be safe!<br><br>

<strong>Liam's Rule:</strong><br>
"Never do b = a with lists!" 🎵`
            }
        },

    ],

    practiceExercises: [
        { id: "ex1", difficulty: "Easy", title: "Exercise 1: Create Playlist",
          description: "Create a list of 5 songs and print info",
          starterCode: `# Create a playlist of 5 songs and print the list, type, length, first, last`,
          solution: `playlist = ["Bohemian Rhapsody","Hotel California","Stairway to Heaven","Imagine","Let It Be"]
print(f"Playlist: {playlist}")
print(f"Type:  {type(playlist)}")
print(f"Songs: {len(playlist)}")
print(f"First: {playlist[0]}")
print(f"Last:  {playlist[-1]}")`,
          explanation: "List created! Index starts at 0, -1 is the last item! 🎵" },

        { id: "ex2", difficulty: "Easy", title: "Exercise 2: Indexing Practice",
          description: "Access items using positive and negative indexing",
          starterCode: `colours = ["red", "orange", "yellow", "green", "blue", "purple"]
# Print 1st, 3rd, last, 2nd-to-last`,
          solution: `colours = ["red","orange","yellow","green","blue","purple"]
print(f"1st:     colours[0]  = {colours[0]}")
print(f"3rd:     colours[2]  = {colours[2]}")
print(f"Last:    colours[-1] = {colours[-1]}")
print(f"2nd-last:colours[-2] = {colours[-2]}")
colours[0] = "crimson"
print(f"After colours[0]='crimson': {colours}")`,
          explanation: "[0]=first, [-1]=last, and you can assign via index too! 🎯" },

        { id: "ex3", difficulty: "Easy", title: "Exercise 3: Slicing Practice",
          description: "Extract portions using slices",
          starterCode: `letters = ["a","b","c","d","e","f","g","h"]
# Get first 3, last 3, every other, reversed`,
          solution: `letters = ["a","b","c","d","e","f","g","h"]
print(f"First 3:     {letters[:3]}")
print(f"Last 3:      {letters[-3:]}")
print(f"Middle:      {letters[2:6]}")
print(f"Every other: {letters[::2]}")
print(f"Reversed:    {letters[::-1]}")`,
          explanation: "Slicing [start:stop:step] — stop is always excluded! ✂️" },

        { id: "ex4", difficulty: "Easy", title: "Exercise 4: Add and Remove",
          description: "Use append, insert, remove, and pop",
          starterCode: `playlist = ["Song A", "Song B", "Song D"]
# Add "Song E" at end, insert "Song C" at index 2, remove "Song A", pop last`,
          solution: `playlist = ["Song A", "Song B", "Song D"]
print(f"Start:  {playlist}")
playlist.append("Song E");  print(f"append: {playlist}")
playlist.insert(2,"Song C"); print(f"insert: {playlist}")
playlist.remove("Song A");   print(f"remove: {playlist}")
popped = playlist.pop();     print(f"pop: removed='{popped}', list={playlist}")`,
          explanation: "All add/remove methods: append, insert, extend and remove, pop! 🔧" },

        { id: "ex5", difficulty: "Easy", title: "Exercise 5: Sort and Search",
          description: "Use sort, sorted, index, and count",
          starterCode: `nums = [5, 2, 8, 1, 9, 2, 3, 7, 2]
# Count 2s, find position of 9, sort ascending and descending`,
          solution: `nums = [5, 2, 8, 1, 9, 2, 3, 7, 2]
print(f"Original: {nums}")
print(f"Count 2s: {nums.count(2)}")
print(f"Position of 9: {nums.index(9)}")
new_sorted = sorted(nums)
print(f"sorted(): {new_sorted}")
print(f"Original unchanged: {nums}")
nums.sort()
print(f"After .sort(): {nums}")
nums.sort(reverse=True)
print(f"Descending: {nums}")`,
          explanation: "sorted() returns new list, .sort() modifies in-place! Key difference! 📋" },

        { id: "ex6", difficulty: "Easy", title: "Exercise 6: List Comprehension Basics",
          description: "Write your first list comprehensions",
          starterCode: `numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
# 1. Squares of all  2. Only evens  3. Squares of odds only`,
          solution: `numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
squares     = [x**2 for x in numbers]
evens       = [x for x in numbers if x % 2 == 0]
odd_squares = [x**2 for x in numbers if x % 2 != 0]
print(f"Squares:     {squares}")
print(f"Evens:       {evens}")
print(f"Odd squares: {odd_squares}")`,
          explanation: "List comprehensions: [expr for x in lst if cond] — Python's superpower! ⚡" },

        { id: "ex7", difficulty: "Medium", title: "Exercise 7: enumerate and zip",
          description: "Loop with enumerate and zip two lists",
          starterCode: `songs     = ["Bohemian Rhapsody", "Hotel California", "Imagine"]
durations = [354, 391, 187]   # seconds
# Print numbered track listing with mm:ss duration`,
          solution: `songs     = ["Bohemian Rhapsody", "Hotel California", "Imagine"]
durations = [354, 391, 187]
print("TRACK LISTING:")
print("-" * 50)
for i, (song, dur) in enumerate(zip(songs, durations), 1):
    mins = dur // 60
    secs = dur % 60
    print(f"  {i}. {song:<25} {mins}:{secs:02d}")
total = sum(durations)
print(f"  Total: {total//60}:{total%60:02d}")`,
          explanation: "enumerate gives index+value, zip pairs two lists. Essential combo! 🎵" },

        { id: "ex8", difficulty: "Medium", title: "Exercise 8: 2D Grid",
          description: "Create and navigate a 2D nested list",
          starterCode: `# Create 3x3 grid with 0s, set center to 5, set corners 1-4, print nicely`,
          solution: `grid = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
grid[1][1] = 5
grid[0][0] = 1; grid[0][2] = 2; grid[2][0] = 3; grid[2][2] = 4
print("GRID:")
for row in grid:
    print("  " + " | ".join(str(c) for c in row))
print(f"Center: grid[1][1] = {grid[1][1]}")`,
          explanation: "2D lists: outer index=row, inner=column. grid[row][col]! 📋" },

        { id: "ex9", difficulty: "Medium", title: "Exercise 9: Copying",
          description: "Demonstrate reference vs copy",
          starterCode: `original = ["Song A", "Song B", "Song C"]
# Create 3 copies using 3 different methods, modify each, prove independence`,
          solution: `original = ["Song A","Song B","Song C"]
copy1 = original.copy()
copy2 = original[:]
copy3 = list(original)
copy1.append("C1 Only")
copy2.append("C2 Only")
copy3.append("C3 Only")
print(f"original: {original}")
print(f"copy1:    {copy1}")
print(f"copy2:    {copy2}")
print(f"copy3:    {copy3}")
ref = original
ref.append("OOPS")
print(f"After ref.append... original: {original} <- CHANGED!")`,
          explanation: "Always use .copy(), [:], or list() to make independent copies! 🔬" },

        { id: "ex10", difficulty: "Medium", title: "Exercise 10: Stack and Queue",
          description: "Implement Stack (LIFO) and Queue (FIFO) using lists",
          starterCode: `# Stack: push 3 songs, pop them all
# Queue: enqueue 3 songs, dequeue them all`,
          solution: `print("STACK (Last In, First Out):")
stack = []
for song in ["Song A", "Song B", "Song C"]:
    stack.append(song)
    print(f"  Push '{song}': {stack}")
print()
while stack:
    print(f"  Pop: '{stack.pop()}' — remaining: {stack}")

print()
from collections import deque
print("QUEUE (First In, First Out):")
queue = deque()
for song in ["Song A", "Song B", "Song C"]:
    queue.append(song)
    print(f"  Enqueue '{song}': {list(queue)}")
print()
while queue:
    print(f"  Dequeue: '{queue.popleft()}' — remaining: {list(queue)}")`,
          explanation: "Stack=LIFO (pop from end), Queue=FIFO (popleft). Use deque for Queue! 📦" },

        { id: "ex11", difficulty: "Medium", title: "Exercise 11: Comprehension with Dicts",
          description: "Use comprehensions on a list of dictionaries",
          starterCode: `students = [
    {"name": "Alice", "grade": 85, "passed": True},
    {"name": "Bob",   "grade": 42, "passed": False},
    {"name": "Carol", "grade": 91, "passed": True},
    {"name": "Dave",  "grade": 78, "passed": True},
]
# 1. Names of students who passed  2. Grades above 80  3. Names+grades of failures`,
          solution: `students = [
    {"name":"Alice","grade":85,"passed":True},
    {"name":"Bob",  "grade":42,"passed":False},
    {"name":"Carol","grade":91,"passed":True},
    {"name":"Dave", "grade":78,"passed":True},
]
passed   = [s["name"] for s in students if s["passed"]]
high     = [s["grade"] for s in students if s["grade"] >= 80]
failed   = [(s["name"], s["grade"]) for s in students if not s["passed"]]
bands    = ["A" if s["grade"]>=90 else "B" if s["grade"]>=80 else "C" if s["grade"]>=70 else "F"
            for s in students]
print(f"Passed:  {passed}")
print(f"High:    {high}")
print(f"Failed:  {failed}")
print(f"Bands:   {bands}")`,
          explanation: "Comprehensions with dict access and conditions — real data processing! 📊" },

        { id: "ex12", difficulty: "Medium", title: "Exercise 12: Custom Sorting",
          description: "Sort a list of dicts using key functions",
          starterCode: `songs = [
    {"title": "Imagine",           "plays": 900,  "year": 1971},
    {"title": "Bohemian Rhapsody", "plays": 1500, "year": 1975},
    {"title": "Yesterday",         "plays": 1200, "year": 1965},
    {"title": "Stairway to Heaven","plays": 1800, "year": 1971},
]
# Sort by plays (desc), by year (asc), by title length`,
          solution: `songs = [
    {"title":"Imagine",           "plays":900,  "year":1971},
    {"title":"Bohemian Rhapsody", "plays":1500, "year":1975},
    {"title":"Yesterday",         "plays":1200, "year":1965},
    {"title":"Stairway to Heaven","plays":1800, "year":1971},
]
by_plays = sorted(songs, key=lambda s: s["plays"], reverse=True)
by_year  = sorted(songs, key=lambda s: s["year"])
by_len   = sorted(songs, key=lambda s: len(s["title"]))

print("By plays (desc):")
for s in by_plays: print(f"  {s['plays']:>5} — {s['title']}")
print("By year:")
for s in by_year:  print(f"  {s['year']} — {s['title']}")
print("By title length:")
for s in by_len:   print(f"  {len(s['title']):>2} chars — {s['title']}")`,
          explanation: "sorted(key=lambda) sorts complex objects. lambda returns what to sort by! 🔧" },

        { id: "ex13", difficulty: "Hard", title: "Exercise 13: Deduplication",
          description: "Remove duplicates while preserving order, then merge playlists",
          starterCode: `playlist1 = ["Song A", "Song B", "Song C", "Song A"]
playlist2 = ["Song B", "Song D", "Song E"]
# Remove duplicates from playlist1 (preserve order)
# Merge both without duplicates`,
          solution: `playlist1 = ["Song A","Song B","Song C","Song A"]
playlist2 = ["Song B","Song D","Song E"]
seen = set(); unique1 = []
for song in playlist1:
    if song not in seen: seen.add(song); unique1.append(song)
print(f"Deduplicated: {unique1}")
merged = list(unique1)
for song in playlist2:
    if song not in merged: merged.append(song)
print(f"Merged: {merged}")
merged2 = list(dict.fromkeys(playlist1 + playlist2))
print(f"dict.fromkeys way: {merged2}")`,
          explanation: "dict.fromkeys() is the cleanest deduplication preserving order! 🎵" },

        { id: "ex14", difficulty: "Hard", title: "Exercise 14: Flatten and Chunk",
          description: "Flatten nested lists and split into chunks",
          starterCode: `nested = [["A","B","C"], ["D","E"], ["F","G","H","I"]]
# Flatten into one list
# Split list(range(1,13)) into chunks of 3`,
          solution: `nested = [["A","B","C"],["D","E"],["F","G","H","I"]]
flat = [item for sublist in nested for item in sublist]
print(f"Flattened: {flat}")

def chunks(lst, n):
    return [lst[i:i+n] for i in range(0, len(lst), n)]

nums    = list(range(1, 13))
chunked = chunks(nums, 3)
print(f"Original:  {nums}")
print(f"Chunks:    {chunked}")

songs   = [f"Song {i}" for i in range(1, 10)]
pages   = chunks(songs, 3)
for i, page in enumerate(pages, 1):
    print(f"  Page {i}: {page}")`,
          explanation: "Flatten with nested comprehension, chunk with slicing — powerful patterns! 📋" },

        { id: "ex15", difficulty: "Hard", title: "Exercise 15: Matrix Transpose",
          description: "Create, display, and transpose a 2D matrix",
          starterCode: `# Create 4x4 identity matrix, then transpose a 3x4 matrix`,
          solution: `n = 4
identity = [[1 if i==j else 0 for j in range(n)] for i in range(n)]
print("Identity:")
for row in identity: print("  " + " ".join(str(x) for x in row))

matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
transposed = [[matrix[r][c] for r in range(len(matrix))]
              for c in range(len(matrix[0]))]
print("Original (3x4):")
for row in matrix: print("  " + " ".join(f"{x:3}" for x in row))
print("Transposed (4x3):")
for row in transposed: print("  " + " ".join(f"{x:3}" for x in row))
print(f"Row sums: {[sum(row) for row in matrix]}")`,
          explanation: "2D list comprehensions for matrix operations — foundation of data science! 📊" },

        { id: "ex16", difficulty: "Hard", title: "Exercise 16: Moving Average",
          description: "Calculate 3-day moving averages",
          starterCode: `daily_plays = [100, 120, 90, 150, 200, 180, 130, 160, 140, 170]
# Calculate 3-day moving average, show trend`,
          solution: `daily_plays = [100, 120, 90, 150, 200, 180, 130, 160, 140, 170]
window = 3
moving_avg = [sum(daily_plays[i:i+window])/window
              for i in range(len(daily_plays)-window+1)]
print("Daily plays:")
for i, plays in enumerate(daily_plays):
    print(f"  Day {i+1:2}: {plays:>4} plays")
print()
print(f"3-day moving average:")
for i, avg in enumerate(moving_avg):
    print(f"  Days {i+1}-{i+window}: {avg:.1f}")
trend = ["up" if moving_avg[i]>moving_avg[i-1] else "dn"
         for i in range(1, len(moving_avg))]
print(f"Trend: {' '.join(trend)}")`,
          explanation: "Moving averages use slicing [i:i+window] — core data analysis technique! 📈" },

        { id: "ex17", difficulty: "Hard", title: "Exercise 17: Priority Queue with bisect",
          description: "Maintain a sorted playlist using bisect",
          starterCode: `import bisect
# Build a sorted list of (plays, title) tuples
# Add songs out of order, always maintain sort
`,
          solution: `import bisect
songs_by_plays = []

def add_song(title, plays):
    bisect.insort(songs_by_plays, (plays, title))

def top_n(n):
    return [(t, p) for p, t in reversed(songs_by_plays[-n:])]

add_song("Imagine",           900)
add_song("Stairway to Heaven",1800)
add_song("Hotel California",  1200)
add_song("Bohemian Rhapsody", 1500)
add_song("Let It Be",         2100)

print("All songs (sorted):")
for plays, title in songs_by_plays:
    bar = "█" * (plays // 300)
    print(f"  {plays:>5} {bar} {title}")
print()
print("Top 3:")
for title, plays in top_n(3):
    print(f"  {plays:>5} plays — {title}")`,
          explanation: "bisect.insort maintains sorted order on insertion — efficient O(log n)! 📋" },

        { id: "ex18", difficulty: "Hard", title: "Exercise 18: Group By Artist",
          description: "Group tracks into a dict of lists by artist",
          starterCode: `tracks = [
    {"title": "Imagine",          "artist": "Lennon"},
    {"title": "Come Together",    "artist": "Beatles"},
    {"title": "Let It Be",        "artist": "Beatles"},
    {"title": "Bohemian Rhapsody","artist": "Queen"},
    {"title": "We Will Rock You", "artist": "Queen"},
    {"title": "Yesterday",        "artist": "Beatles"},
]
# Group into dict: artist -> [list of titles]`,
          solution: `tracks = [
    {"title":"Imagine",          "artist":"Lennon"},
    {"title":"Come Together",    "artist":"Beatles"},
    {"title":"Let It Be",        "artist":"Beatles"},
    {"title":"Bohemian Rhapsody","artist":"Queen"},
    {"title":"We Will Rock You", "artist":"Queen"},
    {"title":"Yesterday",        "artist":"Beatles"},
]
by_artist = {}
for t in tracks:
    by_artist.setdefault(t["artist"], []).append(t["title"])
print("Songs by Artist:")
for artist, songs in sorted(by_artist.items()):
    print(f"  {artist} ({len(songs)} songs):")
    for song in songs: print(f"    - {song}")`,
          explanation: "setdefault is the cleanest way to group into dict-of-lists! 🎵" },

        { id: "ex19", difficulty: "Hard", title: "Exercise 19: Sliding Window",
          description: "Find peak listening window in hourly data",
          starterCode: `hourly = [10,5,3,2,1,0,5,20,45,60,55,50,40,35,30,50,70,80,65,40,20,15,10,8]
# Find the 4-hour window with maximum total plays`,
          solution: `hourly = [10,5,3,2,1,0,5,20,45,60,55,50,40,35,30,50,70,80,65,40,20,15,10,8]
window = 4
windows    = [sum(hourly[i:i+window]) for i in range(len(hourly)-window+1)]
max_plays  = max(windows)
peak_start = windows.index(max_plays)
peak_end   = peak_start + window
print(f"24-hour play data:")
for h, plays in enumerate(hourly):
    bar  = "█" * (plays // 5)
    peak = " PEAK" if peak_start <= h < peak_end else ""
    print(f"  {h:02d}:00  {plays:>3}  {bar}{peak}")
print(f"Best {window}-hr window: {peak_start}:00 - {peak_end}:00 ({max_plays} plays)")`,
          explanation: "Sliding window with slicing [i:i+window] — core data analysis! 📊" },

        { id: "ex20", difficulty: "Hard", title: "Exercise 20: Liam's Complete Music App",
          description: "Build a fully featured music app using all list concepts!",
          starterCode: `# Build Liam's music app with:
# - Add/remove/search songs
# - Sort by plays  - Stats
`,
          solution: `class MusicApp:
    def __init__(self):
        self.library = []
    def add(self, title, artist, plays, duration):
        self.library.append({"title":title,"artist":artist,"plays":plays,"duration":duration})
    def remove(self, title):
        self.library = [s for s in self.library if s["title"] != title]
    def search(self, query):
        q = query.lower()
        return [s for s in self.library if q in s["title"].lower() or q in s["artist"].lower()]
    def top(self, n=5):
        return sorted(self.library, key=lambda s: s["plays"], reverse=True)[:n]
    def stats(self):
        plays = [s["plays"] for s in self.library]
        return {"songs":len(self.library),"total_plays":sum(plays),"avg":sum(plays)//len(plays)}

app = MusicApp()
app.add("Bohemian Rhapsody",  "Queen",    1500, 354)
app.add("Stairway to Heaven", "Zeppelin", 1800, 480)
app.add("Hotel California",   "Eagles",   1200, 391)
app.add("Imagine",            "Lennon",    900, 187)
app.add("Let It Be",          "Beatles",  2100, 243)

print("TOP 3:")
for i, s in enumerate(app.top(3), 1):
    print(f"  {i}. {s['title']} — {s['plays']} plays")

print()
print("SEARCH Beatles:")
for s in app.search("beatles"):
    print(f"  - {s['title']}")

print()
for k, v in app.stats().items():
    print(f"  {k}: {v}")`,
          explanation: `🎉 <strong>COMPLETE MUSIC APP!</strong><br><br>

All list concepts used:<br>
• Comprehensions for search/filter<br>
• sorted(key=lambda) for rankings<br>
• Slicing for top-n<br>
• List as a mini-database!<br><br>

<strong>Liam's app is live! 🎵🏆</strong>` }
    ],

    summary: `
        <h3>🎉 Lists Mastered!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4 style="font-size:20px;">Everything You Learned!</h4>
                <ul style="font-size:15px;line-height:1.8;margin-left:20px;margin-top:8px;">
                    <li>✅ List anatomy: ordered, mutable, indexed, allows duplicates</li>
                    <li>✅ Creating: literals, list(), range(), comprehensions, repetition</li>
                    <li>✅ Indexing: [0]=first, [-1]=last, [start:stop:step]</li>
                    <li>✅ All 11 methods: append, insert, extend, remove, pop, clear, copy, index, count, sort, reverse</li>
                    <li>✅ Comprehensions, enumerate, zip, sorted(key=lambda)</li>
                    <li>✅ Mutability: b=a is reference, not copy! Use .copy()</li>
                    <li>✅ 20 exercises from basics to complete music app!</li>
                </ul>
            </div>
        </div>
    `
};

console.log("✅ ULTIMATE Lists module loaded — Liam's Music App is playing!");