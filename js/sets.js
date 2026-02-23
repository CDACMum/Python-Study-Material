// 🎯🎯🎯 PYTHON SETS – ULTIMATE COMPREHENSIVE GUIDE 🎯🎯🎯
// The most detailed, beginner-friendly guide to Python Sets!
// Featuring: Zara's Social Network, 6 Sections, SVG Diagrams, 20 Exercises!

var sets = {
    title: "Python Sets – Complete Mastery",
    description: "Master Python Sets with Zara's Social Network!",
    breadcrumb: ["Data Structures", "Sets"],

    sections: [

        // ─── SECTION 1: INTRO ─────────────────────────────────────
        {
            id: "sets-story-intro",
            title: "👥 Zara's Social Network – Introduction to Sets",
            content: `
                <h3>👥 Zara's Social Network – Why We Need Sets!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">👥</div>
                        <h4 class="beginner-tip-title">Meet Zara – Building a Social Network in Python!</h4>
                    </div>
                    <p style="font-size:18px;line-height:1.9;color:var(--text-primary);">
                        Zara is a 20-year-old developer building a social network. She needs to track
                        followers, friends, and interests — and she discovered that <strong>Sets</strong>
                        are perfect for these tasks!
                    </p>
                    <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# ❌ Zara's first attempt with a LIST:
followers = ["alice", "bob", "alice", "charlie", "bob"]
# Problem: duplicates! alice and bob appear twice!
# Checking if someone follows is SLOW on big lists
# Finding mutual friends requires complex code</pre>
                    <p style="font-size:17px;line-height:1.9;color:var(--text-primary);margin-top:10px;">
                        <strong>The solution: Python Sets!</strong> Automatically unique, lightning-fast
                        membership testing, and built-in set math for social graphs!
                    </p>
                    <ul style="margin-left:20px;font-size:16px;line-height:1.8;color:var(--text-primary);margin-top:10px;">
                        <li>🚫 <strong>No duplicates</strong> — each item appears exactly once</li>
                        <li>⚡ <strong>O(1) lookup</strong> — checking membership is instantaneous</li>
                        <li>🔢 <strong>Unordered</strong> — no index, no position guarantee</li>
                        <li>🔄 <strong>Mutable</strong> — can add/remove items</li>
                        <li>🔣 <strong>Hashable items only</strong> — strings, ints, tuples (no lists inside)</li>
                    </ul>
                </div>

                <div class="visual-container">
                    <h4>👥 Set vs List – The Key Differences</h4>
                    <svg viewBox="0 0 900 520" style="max-width:100%;height:auto;">
                        <rect width="900" height="520" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">Set vs List – When to Use Each</text>

                        <!-- List column -->
                        <rect x="50" y="55" width="370" height="430" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="235" y="88" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">📋 LIST</text>
                        <text x="235" y="110" text-anchor="middle" fill="#94a3b8" font-size="13">["alice","bob","alice"]</text>

                        <text x="80" y="145" fill="#e2e8f0" font-size="14">✅ Ordered (maintains order)</text>
                        <text x="80" y="170" fill="#e2e8f0" font-size="14">✅ Allows duplicates</text>
                        <text x="80" y="195" fill="#e2e8f0" font-size="14">✅ Index access [0], [1]...</text>
                        <text x="80" y="220" fill="#e2e8f0" font-size="14">✅ Any item type</text>
                        <text x="80" y="245" fill="#ef4444" font-size="14">❌ Slow membership test (O(n))</text>
                        <text x="80" y="270" fill="#ef4444" font-size="14">❌ Manual duplicate removal</text>
                        <text x="80" y="295" fill="#ef4444" font-size="14">❌ No built-in set math</text>

                        <rect x="70" y="320" width="310" height="140" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="225" y="345" text-anchor="middle" fill="#3b82f6" font-size="13" font-weight="bold">Best For:</text>
                        <text x="90" y="370" fill="#e2e8f0" font-size="13">• Ordered sequences</text>
                        <text x="90" y="392" fill="#e2e8f0" font-size="13">• Playlists, timelines</text>
                        <text x="90" y="414" fill="#e2e8f0" font-size="13">• When duplicates matter</text>
                        <text x="90" y="436" fill="#e2e8f0" font-size="13">• Indexing needed</text>

                        <!-- Set column -->
                        <rect x="480" y="55" width="370" height="430" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="665" y="88" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">🎯 SET</text>
                        <text x="665" y="110" text-anchor="middle" fill="#94a3b8" font-size="13">{"alice", "bob", "charlie"}</text>

                        <text x="510" y="145" fill="#ef4444" font-size="14">❌ Unordered (no index)</text>
                        <text x="510" y="170" fill="#ef4444" font-size="14">❌ No duplicates allowed</text>
                        <text x="510" y="195" fill="#ef4444" font-size="14">❌ No index access</text>
                        <text x="510" y="220" fill="#ef4444" font-size="14">❌ Items must be hashable</text>
                        <text x="510" y="245" fill="#10b981" font-size="14">✅ Ultra-fast lookup (O(1))</text>
                        <text x="510" y="270" fill="#10b981" font-size="14">✅ Auto-removes duplicates</text>
                        <text x="510" y="295" fill="#10b981" font-size="14">✅ Union, intersect, diff!</text>

                        <rect x="500" y="320" width="310" height="140" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="655" y="345" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Best For:</text>
                        <text x="520" y="370" fill="#e2e8f0" font-size="13">• Unique collections</text>
                        <text x="520" y="392" fill="#e2e8f0" font-size="13">• Followers, tags, IDs</text>
                        <text x="520" y="414" fill="#e2e8f0" font-size="13">• Removing duplicates</text>
                        <text x="520" y="436" fill="#e2e8f0" font-size="13">• Mutual friends, overlap</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# ZARA'S SOCIAL NETWORK – SETS INTRODUCTION

print("=" * 65)
print("👥 ZARA'S SOCIAL NETWORK – PYTHON SETS INTRO")
print("=" * 65)
print()

# The LIST way (problems with duplicates)
followers_list = ["alice", "bob", "alice", "charlie", "bob", "alice"]
print(f"List with duplicates: {followers_list}")
print(f"Length: {len(followers_list)} (but only 3 unique!)")
print()

# The SET way (automatic uniqueness!)
followers_set = {"alice", "bob", "alice", "charlie", "bob", "alice"}
print(f"Set (auto-unique): {followers_set}")
print(f"Length: {len(followers_set)} (correct!)")
print()

# Convert list to set to remove duplicates
cleaned = set(followers_list)
print(f"list → set: {cleaned}")
print()

# Membership testing
print("MEMBERSHIP TESTING:")
print(f"  'alice' in list: {('alice' in followers_list)} (scans whole list)")
print(f"  'alice' in set:  {('alice' in followers_set)} (instant hash lookup!)")
print(f"  'zara'  in set:  {('zara' in followers_set)}")
print()

# Sets are unordered — no index!
try:
    followers_set[0]
except TypeError as e:
    print(f"followers_set[0] → ERROR: {e}")
print()
print("Key facts: no index, no duplicates, super fast lookup!")`,
                explanation: `👥 <strong>Sets Introduction Complete!</strong><br><br>

<strong>What Is a Set?</strong><br>
• Unordered collection of unique items<br>
• No duplicates — auto-removed!<br>
• No index — can't do set[0]<br>
• O(1) membership testing<br><br>

<strong>Zara's Insight:</strong><br>
"Sets handle followers perfectly!" 👥`
            }
        },

        // ─── SECTION 2: CREATING & MODIFYING SETS ────────────────
        {
            id: "creating-modifying-sets",
            title: "🏗️ Creating & Modifying Sets",
            content: `
                <h3>🏗️ Creating & Modifying Sets – All Methods</h3>

                <div class="visual-container">
                    <h4>🏗️ Creating Sets – All Methods + Modification</h4>
                    <svg viewBox="0 0 900 700" style="max-width:100%;height:auto;">
                        <rect width="900" height="700" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Creating &amp; Modifying Python Sets</text>

                        <!-- Creation methods -->
                        <rect x="50" y="55" width="380" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="240" y="83" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">1. Curly Brace Literal</text>
                        <text x="70" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">tags = {"python", "coding", "web"}</text>
                        <text x="70" y="132" fill="#94a3b8" font-size="12">Use {} with items inside</text>

                        <rect x="470" y="55" width="380" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="660" y="83" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">2. set() Constructor</text>
                        <text x="490" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">s = set()              # empty!</text>
                        <text x="490" y="130" fill="#e2e8f0" font-size="13" font-family="monospace">s = set(["a","b","a"]) # from list</text>

                        <rect x="50" y="175" width="800" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="450" y="203" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">⚠️ CRITICAL: Empty Set vs Empty Dict!</text>
                        <text x="70" y="230" fill="#e2e8f0" font-size="13" font-family="monospace">empty_set  = set()   # ✅ correct empty set</text>
                        <text x="400" y="230" fill="#ef4444" font-size="13" font-family="monospace">wrong = {}  # ❌ this is an empty DICT!</text>

                        <!-- Methods header -->
                        <text x="450" y="290" text-anchor="middle" fill="#818cf8" font-size="18" font-weight="bold">Set Modification Methods</text>

                        <!-- add -->
                        <rect x="50" y="306" width="800" height="52" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="80" y="336" fill="#10b981" font-size="15" font-weight="bold">.add(item)</text>
                        <text x="290" y="336" fill="#e2e8f0" font-size="13" font-family="monospace">s.add("alice")  — adds one item (no-op if already exists)</text>

                        <!-- update -->
                        <rect x="50" y="368" width="800" height="52" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="80" y="398" fill="#3b82f6" font-size="15" font-weight="bold">.update(iterable)</text>
                        <text x="290" y="398" fill="#e2e8f0" font-size="13" font-family="monospace">s.update(["bob","carol"])  — add multiple items</text>

                        <!-- remove -->
                        <rect x="50" y="430" width="380" height="52" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="8"/>
                        <text x="80" y="460" fill="#ef4444" font-size="15" font-weight="bold">.remove(item)</text>
                        <text x="80" y="478" fill="#94a3b8" font-size="12">Raises KeyError if not found!</text>

                        <!-- discard -->
                        <rect x="470" y="430" width="380" height="52" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="500" y="460" fill="#f59e0b" font-size="15" font-weight="bold">.discard(item)</text>
                        <text x="500" y="478" fill="#94a3b8" font-size="12">Safe — no error if not found!</text>

                        <!-- pop -->
                        <rect x="50" y="492" width="380" height="52" fill="#1e293b" stroke="#8b5cf6" stroke-width="2" rx="8"/>
                        <text x="80" y="522" fill="#8b5cf6" font-size="15" font-weight="bold">.pop()</text>
                        <text x="80" y="540" fill="#94a3b8" font-size="12">Removes + returns RANDOM item!</text>

                        <!-- clear -->
                        <rect x="470" y="492" width="380" height="52" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="500" y="522" fill="#ec4899" font-size="15" font-weight="bold">.clear()</text>
                        <text x="500" y="540" fill="#94a3b8" font-size="12">Removes ALL items → set()</text>

                        <!-- Set comprehension -->
                        <rect x="50" y="560" width="800" height="120" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="450" y="588" text-anchor="middle" fill="#06b6d4" font-size="16" font-weight="bold">Set Comprehension — Like list comp but with {}!</text>
                        <text x="70" y="615" fill="#e2e8f0" font-size="13" font-family="monospace">squares = {x**2 for x in range(10)}</text>
                        <text x="70" y="637" fill="#e2e8f0" font-size="13" font-family="monospace">unique_lengths = {len(word) for word in ["hi","hello","hey","world"]}</text>
                        <text x="70" y="660" fill="#06b6d4" font-size="13" font-family="monospace">→ {2, 5}   (only unique lengths!)</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>What Can Go IN a Set? (Hashability!)</h4>
                        <pre style="background:#000;color:#f59e0b;padding:14px;border-radius:8px;font-size:14px;">
# ✅ ALLOWED (hashable / immutable):
s = {42, 3.14, "hello", True, (1, 2, 3)}

# ❌ NOT ALLOWED (unhashable / mutable):
s = {[1, 2, 3]}    # TypeError: list is unhashable
s = {{1: "a"}}     # TypeError: dict is unhashable

# WHY? Sets use hash tables internally.
# Only immutable types have a stable hash value.

# WORKAROUND: Use tuples instead of lists
s = {(1, 2), (3, 4)}  # ✅ tuples inside sets work!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# CREATING & MODIFYING SETS

print("=" * 65)
print("🏗️  CREATING & MODIFYING SETS")
print("=" * 65)
print()

# Creation methods
print("CREATING SETS:")
s1 = {"alice", "bob", "charlie"}       # literal
s2 = set(["alice", "bob", "alice"])    # from list (removes dups)
s3 = set("banana")                     # from string (unique chars!)
s4 = set()                             # empty (NOT {})
s5 = {x**2 for x in range(1, 6)}      # comprehension

print(f"  Literal:       {s1}")
print(f"  From list:     {s2}")
print(f"  From string:   {s3}  (unique chars of 'banana')")
print(f"  Empty:         {s4}  type={type(s4)}")
print(f"  Comprehension: {s5}")
print()

# Modifying
followers = {"alice", "bob"}
print(f"Start: {followers}")

followers.add("charlie")
print(f"add('charlie'):    {followers}")

followers.update(["diana", "eve", "alice"])  # alice ignored (exists)
print(f"update([d,e,a]):   {followers}")

followers.remove("bob")      # error if not found
print(f"remove('bob'):     {followers}")

followers.discard("nobody")  # safe — no error
print(f"discard('nobody'): {followers}  (no error!)")

popped = followers.pop()     # random item!
print(f"pop():             removed='{popped}', set={followers}")
print()

# Deduplication with sets
print("REMOVING DUPLICATES FROM LIST:")
raw = [1, 2, 3, 2, 1, 4, 3, 5, 2]
unique = list(set(raw))
print(f"  Raw:    {raw}")
print(f"  Unique: {sorted(unique)}  (order may vary)")`,
                explanation: `🏗️ <strong>Set Creation & Modification Mastered!</strong><br><br>

<strong>Creating:</strong><br>
• <code>{}</code> — literal (NOT for empty!)<br>
• <code>set()</code> — empty or from iterable<br>
• <code>{x for x in ...}</code> — comprehension<br><br>

<strong>Modifying:</strong><br>
• <code>.add()</code> — add one<br>
• <code>.update()</code> — add many<br>
• <code>.remove()</code> — error if missing!<br>
• <code>.discard()</code> — safe remove<br>
• <code>.pop()</code> — remove random<br><br>

<strong>Zara's Trick:</strong><br>
"list(set(my_list)) removes all duplicates!" 👥`
            }
        },

        // ─── SECTION 3: SET OPERATIONS ────────────────────────────
        {
            id: "set-operations",
            title: "🔢 Set Operations – Union, Intersection & More",
            content: `
                <h3>🔢 Set Operations – The Mathematical Power of Sets</h3>

                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    This is where sets truly shine! Union, intersection, difference, and
                    symmetric difference are perfect for Zara's social graph features!
                </p>

                <div class="visual-container">
                    <h4>🔢 All Set Operations – Venn Diagram Style</h4>
                    <svg viewBox="0 0 900 860" style="max-width:100%;height:auto;">
                        <rect width="900" height="860" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            Set Operations – Zara's Social Network
                        </text>
                        <text x="450" y="58" text-anchor="middle" fill="#94a3b8" font-size="14">
                            A = alice's followers  |  B = bob's followers
                        </text>

                        <!-- UNION -->
                        <rect x="50" y="75" width="800" height="170" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="450" y="105" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">UNION  A | B  (or A.union(B))</text>
                        <text x="450" y="127" text-anchor="middle" fill="#94a3b8" font-size="13">Everyone who follows EITHER Alice OR Bob (or both)</text>
                        <!-- Venn circles -->
                        <circle cx="280" cy="185" r="55" fill="#10b981" fill-opacity="0.3" stroke="#10b981" stroke-width="2"/>
                        <circle cx="350" cy="185" r="55" fill="#10b981" fill-opacity="0.3" stroke="#10b981" stroke-width="2"/>
                        <text x="255" y="185" text-anchor="middle" fill="#e2e8f0" font-size="11">alice</text>
                        <text x="255" y="200" text-anchor="middle" fill="#e2e8f0" font-size="11">zara</text>
                        <text x="315" y="185" text-anchor="middle" fill="#ffffff" font-size="11">carol</text>
                        <text x="375" y="185" text-anchor="middle" fill="#e2e8f0" font-size="11">dave</text>
                        <text x="375" y="200" text-anchor="middle" fill="#e2e8f0" font-size="11">eve</text>
                        <text x="550" y="175" fill="#e2e8f0" font-size="13" font-family="monospace">A | B</text>
                        <text x="550" y="198" fill="#10b981" font-size="13" font-family="monospace">→ {"alice","carol","zara","dave","eve"}</text>
                        <text x="550" y="222" fill="#94a3b8" font-size="12">ALL unique followers combined</text>

                        <!-- INTERSECTION -->
                        <rect x="50" y="263" width="800" height="170" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="450" y="293" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">INTERSECTION  A &amp; B  (or A.intersection(B))</text>
                        <text x="450" y="315" text-anchor="middle" fill="#94a3b8" font-size="13">Mutual followers — people who follow BOTH Alice AND Bob</text>
                        <circle cx="280" cy="373" r="55" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="2"/>
                        <circle cx="350" cy="373" r="55" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="2"/>
                        <text x="255" y="373" text-anchor="middle" fill="#94a3b8" font-size="11">alice</text>
                        <text x="255" y="388" text-anchor="middle" fill="#94a3b8" font-size="11">zara</text>
                        <rect x="295" y="353" width="40" height="40" fill="#3b82f6" fill-opacity="0.5" rx="4"/>
                        <text x="315" y="375" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="bold">carol</text>
                        <text x="375" y="373" text-anchor="middle" fill="#94a3b8" font-size="11">dave</text>
                        <text x="375" y="388" text-anchor="middle" fill="#94a3b8" font-size="11">eve</text>
                        <text x="550" y="363" fill="#e2e8f0" font-size="13" font-family="monospace">A &amp; B</text>
                        <text x="550" y="386" fill="#3b82f6" font-size="13" font-family="monospace">→ {"carol"}</text>
                        <text x="550" y="409" fill="#94a3b8" font-size="12">Only those in BOTH sets</text>

                        <!-- DIFFERENCE -->
                        <rect x="50" y="451" width="800" height="170" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="450" y="481" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">DIFFERENCE  A - B  (or A.difference(B))</text>
                        <text x="450" y="503" text-anchor="middle" fill="#94a3b8" font-size="13">Followers of Alice who do NOT follow Bob</text>
                        <circle cx="280" cy="561" r="55" fill="#f59e0b" fill-opacity="0.3" stroke="#f59e0b" stroke-width="2"/>
                        <circle cx="350" cy="561" r="55" fill="#1e293b" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3"/>
                        <text x="255" y="555" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="bold">alice</text>
                        <text x="255" y="570" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="bold">zara</text>
                        <text x="315" y="561" text-anchor="middle" fill="#94a3b8" font-size="11">carol</text>
                        <text x="375" y="555" text-anchor="middle" fill="#94a3b8" font-size="11">dave</text>
                        <text x="375" y="570" text-anchor="middle" fill="#94a3b8" font-size="11">eve</text>
                        <text x="550" y="551" fill="#e2e8f0" font-size="13" font-family="monospace">A - B</text>
                        <text x="550" y="574" fill="#f59e0b" font-size="13" font-family="monospace">→ {"alice", "zara"}</text>
                        <text x="550" y="597" fill="#94a3b8" font-size="12">In A but NOT in B</text>

                        <!-- SYMMETRIC DIFFERENCE -->
                        <rect x="50" y="639" width="800" height="170" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="12"/>
                        <text x="450" y="669" text-anchor="middle" fill="#ec4899" font-size="20" font-weight="bold">SYMMETRIC DIFF  A ^ B  (or A.symmetric_difference(B))</text>
                        <text x="450" y="691" text-anchor="middle" fill="#94a3b8" font-size="13">Followers of one but NOT both — no mutual followers</text>
                        <circle cx="280" cy="749" r="55" fill="#ec4899" fill-opacity="0.3" stroke="#ec4899" stroke-width="2"/>
                        <circle cx="350" cy="749" r="55" fill="#ec4899" fill-opacity="0.3" stroke="#ec4899" stroke-width="2"/>
                        <rect x="295" y="730" width="40" height="38" fill="#0f172a" rx="4"/>
                        <text x="255" y="745" text-anchor="middle" fill="#ec4899" font-size="11" font-weight="bold">alice</text>
                        <text x="255" y="760" text-anchor="middle" fill="#ec4899" font-size="11" font-weight="bold">zara</text>
                        <text x="315" y="749" text-anchor="middle" fill="#94a3b8" font-size="10">carol</text>
                        <text x="375" y="745" text-anchor="middle" fill="#ec4899" font-size="11" font-weight="bold">dave</text>
                        <text x="375" y="760" text-anchor="middle" fill="#ec4899" font-size="11" font-weight="bold">eve</text>
                        <text x="550" y="739" fill="#e2e8f0" font-size="13" font-family="monospace">A ^ B</text>
                        <text x="550" y="762" fill="#ec4899" font-size="13" font-family="monospace">→ {"alice","zara","dave","eve"}</text>
                        <text x="550" y="785" fill="#94a3b8" font-size="12">In A or B, but NOT both</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Operator vs Method — Both Work!</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
A = {"alice", "carol", "zara"}
B = {"carol", "dave", "eve"}

# Using OPERATORS (short, Pythonic)
print(A | B)   # Union
print(A & B)   # Intersection
print(A - B)   # Difference (A minus B)
print(A ^ B)   # Symmetric difference

# Using METHODS (works with any iterable!)
print(A.union(B))
print(A.intersection(B))
print(A.difference(B))
print(A.symmetric_difference(B))

# Methods accept lists too! Operators require sets.
print(A.union(["carol", "frank"]))   # ✅ works!
# print(A | ["carol", "frank"])       # ❌ TypeError</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# SET OPERATIONS – ZARA'S SOCIAL GRAPH

print("=" * 65)
print("🔢 SET OPERATIONS – SOCIAL NETWORK ANALYSIS")
print("=" * 65)
print()

alice_followers = {"bob", "carol", "dave", "zara", "frank"}
bob_followers   = {"carol", "zara", "eve",  "maya", "frank"}

print(f"Alice's followers: {alice_followers}")
print(f"Bob's followers:   {bob_followers}")
print()

# UNION — all followers of either
all_followers = alice_followers | bob_followers
print(f"ALL followers (union |):")
print(f"  {all_followers}")
print(f"  Count: {len(all_followers)}")
print()

# INTERSECTION — mutual followers
mutual = alice_followers & bob_followers
print(f"MUTUAL followers (intersection &):")
print(f"  {mutual}")
print(f"  Count: {len(mutual)}")
print()

# DIFFERENCE — exclusive to Alice
alice_only = alice_followers - bob_followers
print(f"ALICE only (difference -):")
print(f"  {alice_only}")

bob_only = bob_followers - alice_followers
print(f"BOB only:")
print(f"  {bob_only}")
print()

# SYMMETRIC DIFFERENCE — exclusive to either
exclusive = alice_followers ^ bob_followers
print(f"EXCLUSIVE (symmetric diff ^):")
print(f"  {exclusive}")
print()

# SUBSET & SUPERSET
vip = {"carol", "zara"}
print(f"VIP set: {vip}")
print(f"  vip.issubset(alice): {vip.issubset(alice_followers)}")
print(f"  alice.issuperset(vip): {alice_followers.issuperset(vip)}")
print(f"  alice.isdisjoint(bob): {alice_followers.isdisjoint(bob_followers)}")
print()

# "Friends of friends" pattern
print("FRIENDS-OF-FRIENDS SUGGESTIONS for Alice:")
friends_of_bob = bob_followers - {alice_followers}
suggestions = bob_only - alice_followers
print(f"  Suggest: {suggestions}")`,
                explanation: `🔢 <strong>Set Operations Mastered!</strong><br><br>

<strong>4 Core Operations:</strong><br>
• <code>A | B</code> — Union (all items)<br>
• <code>A &amp; B</code> — Intersection (shared)<br>
• <code>A - B</code> — Difference (A not B)<br>
• <code>A ^ B</code> — Symmetric diff<br><br>

<strong>Testing Relations:</strong><br>
• <code>.issubset()</code> — all A in B?<br>
• <code>.issuperset()</code> — all B in A?<br>
• <code>.isdisjoint()</code> — no overlap?<br><br>

<strong>Zara's Key Feature!</strong><br>
"Mutual friends = intersection!" 👥`
            }
        },

        // ─── SECTION 4: SET METHODS ───────────────────────────────
        {
            id: "set-methods-complete",
            title: "🔧 Complete Set Methods Reference",
            content: `
                <h3>🔧 All Set Methods – Complete Reference</h3>

                <div class="visual-container">
                    <h4>🔧 All Set Methods at a Glance</h4>
                    <svg viewBox="0 0 900 720" style="max-width:100%;height:auto;">
                        <rect width="900" height="720" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Complete Set Methods Reference</text>

                        <!-- Header -->
                        <rect x="50" y="52" width="800" height="38" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="6"/>
                        <text x="180" y="77" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="bold">Method</text>
                        <text x="430" y="77" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="bold">Operator</text>
                        <text x="680" y="77" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="bold">Description</text>

                        <!-- add -->
                        <rect x="50" y="98" width="800" height="48" fill="#1e293b" stroke="#10b981" stroke-width="1" rx="4"/>
                        <text x="70" y="128" fill="#10b981" font-size="13" font-family="monospace">.add(elem)</text>
                        <text x="430" y="128" text-anchor="middle" fill="#94a3b8" font-size="12">—</text>
                        <text x="510" y="128" fill="#e2e8f0" font-size="12">Add single element</text>

                        <!-- update -->
                        <rect x="50" y="154" width="800" height="48" fill="#1e293b" stroke="#3b82f6" stroke-width="1" rx="4"/>
                        <text x="70" y="184" fill="#3b82f6" font-size="13" font-family="monospace">.update(iter)</text>
                        <text x="430" y="184" text-anchor="middle" fill="#3b82f6" font-size="13" font-weight="bold">|=</text>
                        <text x="510" y="184" fill="#e2e8f0" font-size="12">Add all items from iterable</text>

                        <!-- remove -->
                        <rect x="50" y="210" width="800" height="48" fill="#1e293b" stroke="#ef4444" stroke-width="1" rx="4"/>
                        <text x="70" y="240" fill="#ef4444" font-size="13" font-family="monospace">.remove(elem)</text>
                        <text x="430" y="240" text-anchor="middle" fill="#94a3b8" font-size="12">—</text>
                        <text x="510" y="240" fill="#e2e8f0" font-size="12">Remove — KeyError if missing</text>

                        <!-- discard -->
                        <rect x="50" y="266" width="800" height="48" fill="#1e293b" stroke="#f59e0b" stroke-width="1" rx="4"/>
                        <text x="70" y="296" fill="#f59e0b" font-size="13" font-family="monospace">.discard(elem)</text>
                        <text x="430" y="296" text-anchor="middle" fill="#94a3b8" font-size="12">—</text>
                        <text x="510" y="296" fill="#e2e8f0" font-size="12">Remove — no error if missing ✅</text>

                        <!-- pop -->
                        <rect x="50" y="322" width="800" height="48" fill="#1e293b" stroke="#8b5cf6" stroke-width="1" rx="4"/>
                        <text x="70" y="352" fill="#8b5cf6" font-size="13" font-family="monospace">.pop()</text>
                        <text x="430" y="352" text-anchor="middle" fill="#94a3b8" font-size="12">—</text>
                        <text x="510" y="352" fill="#e2e8f0" font-size="12">Remove &amp; return arbitrary element</text>

                        <!-- union -->
                        <rect x="50" y="378" width="800" height="48" fill="#1e293b" stroke="#10b981" stroke-width="1" rx="4"/>
                        <text x="70" y="408" fill="#10b981" font-size="13" font-family="monospace">.union(other)</text>
                        <text x="430" y="408" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">|</text>
                        <text x="510" y="408" fill="#e2e8f0" font-size="12">New set with all items</text>

                        <!-- intersection -->
                        <rect x="50" y="434" width="800" height="48" fill="#1e293b" stroke="#3b82f6" stroke-width="1" rx="4"/>
                        <text x="70" y="464" fill="#3b82f6" font-size="13" font-family="monospace">.intersection(other)</text>
                        <text x="430" y="464" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">&amp;</text>
                        <text x="510" y="464" fill="#e2e8f0" font-size="12">New set with shared items only</text>

                        <!-- difference -->
                        <rect x="50" y="490" width="800" height="48" fill="#1e293b" stroke="#f59e0b" stroke-width="1" rx="4"/>
                        <text x="70" y="520" fill="#f59e0b" font-size="13" font-family="monospace">.difference(other)</text>
                        <text x="430" y="520" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">-</text>
                        <text x="510" y="520" fill="#e2e8f0" font-size="12">Items in self but not in other</text>

                        <!-- symmetric_difference -->
                        <rect x="50" y="546" width="800" height="48" fill="#1e293b" stroke="#ec4899" stroke-width="1" rx="4"/>
                        <text x="70" y="576" fill="#ec4899" font-size="13" font-family="monospace">.symmetric_difference(other)</text>
                        <text x="430" y="576" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">^</text>
                        <text x="510" y="576" fill="#e2e8f0" font-size="12">Items in one but not both</text>

                        <!-- issubset -->
                        <rect x="50" y="602" width="380" height="48" fill="#1e293b" stroke="#06b6d4" stroke-width="1" rx="4"/>
                        <text x="70" y="632" fill="#06b6d4" font-size="13" font-family="monospace">.issubset(other)</text>
                        <text x="70" y="646" fill="#94a3b8" font-size="11">All items in self also in other?  ( &lt;= )</text>

                        <!-- issuperset -->
                        <rect x="470" y="602" width="380" height="48" fill="#1e293b" stroke="#06b6d4" stroke-width="1" rx="4"/>
                        <text x="490" y="632" fill="#06b6d4" font-size="13" font-family="monospace">.issuperset(other)</text>
                        <text x="490" y="646" fill="#94a3b8" font-size="11">Other is a subset of self?  ( &gt;= )</text>

                        <!-- isdisjoint -->
                        <rect x="50" y="658" width="800" height="48" fill="#1e293b" stroke="#f97316" stroke-width="2" rx="4"/>
                        <text x="70" y="688" fill="#f97316" font-size="13" font-family="monospace">.isdisjoint(other)</text>
                        <text x="430" y="688" text-anchor="middle" fill="#94a3b8" font-size="12">—</text>
                        <text x="510" y="688" fill="#e2e8f0" font-size="12">True if NO common elements</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">In-Place vs Creating New Set</h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">In-Place Operations (modify original)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
A = {1, 2, 3}
B = {3, 4, 5}

A |= B    # same as A.update(B)          → {1,2,3,4,5}
A &= B    # same as A.intersection_update(B)
A -= B    # same as A.difference_update(B)
A ^= B    # same as A.symmetric_difference_update(B)

# These modify A directly and return None</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">frozenset — Immutable Sets</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# frozenset is an immutable set — cannot add/remove!
fs = frozenset({"alice", "bob", "carol"})

# Use as dict key or inside a set (regular sets can't!)
cache = {frozenset({1,2,3}): "result"}   # ✅

# All read operations still work
print("alice" in fs)        # True
print(fs | {"dave"})        # works — creates new frozenset
print(len(fs))              # 3</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# COMPLETE SET METHODS DEMO

print("=" * 65)
print("🔧 ALL SET METHODS DEMONSTRATED")
print("=" * 65)
print()

A = {"alice", "bob", "carol"}
B = {"carol", "dave", "eve"}
print(f"A = {A}")
print(f"B = {B}")
print()

# All operations
print("SET OPERATIONS:")
print(f"  A | B  (union):       {A | B}")
print(f"  A & B  (intersect):   {A & B}")
print(f"  A - B  (diff A-B):    {A - B}")
print(f"  B - A  (diff B-A):    {B - A}")
print(f"  A ^ B  (sym diff):    {A ^ B}")
print()

# Relationships
small = {"carol"}
print("SET RELATIONSHIPS:")
print(f"  small = {small}")
print(f"  small.issubset(A):    {small.issubset(A)}")
print(f"  A.issuperset(small):  {A.issuperset(small)}")
print(f"  A.isdisjoint(B):      {A.isdisjoint(B)}")
print()

# In-place operations
C = {"alice", "bob"}
D = {"bob", "carol"}
C |= D
print(f"In-place C |= D:  {C}")

# frozenset
fs = frozenset({"tag1", "tag2", "tag3"})
print(f"frozenset: {fs}")
print(f"'tag1' in fs: {'tag1' in fs}")

# Common use: tag system
posts = [
    {"title": "Post 1", "tags": {"python", "coding"}},
    {"title": "Post 2", "tags": {"python", "web"}},
    {"title": "Post 3", "tags": {"coding", "tutorial"}},
]
print()
print("TAG SEARCH:")
search_tags = {"python", "coding"}
for post in posts:
    if post["tags"] & search_tags:  # any overlap
        print(f"  Match: {post['title']} — tags: {post['tags']}")`,
                explanation: `🔧 <strong>All Set Methods Mastered!</strong><br><br>

<strong>In-Place (modify A):</strong><br>
<code>A |= B</code> <code>A &amp;= B</code> <code>A -= B</code> <code>A ^= B</code><br><br>

<strong>Return New Set:</strong><br>
<code>A | B</code> <code>A &amp; B</code> <code>A - B</code> <code>A ^ B</code><br><br>

<strong>Relations:</strong><br>
<code>.issubset()</code> <code>.issuperset()</code> <code>.isdisjoint()</code><br><br>

<strong>frozenset:</strong><br>
Immutable set — use as dict key! 🎯`
            }
        },

        // ─── SECTION 5: PERFORMANCE & USE CASES ──────────────────
        {
            id: "set-performance-usecases",
            title: "⚡ Performance & Real-World Use Cases",
            content: `
                <h3>⚡ Why Sets Are Fast & When to Use Them</h3>

                <div class="visual-container">
                    <h4>⚡ Set Performance – Hash Table Under the Hood</h4>
                    <svg viewBox="0 0 900 420" style="max-width:100%;height:auto;">
                        <rect width="900" height="420" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Why Sets Are O(1) — Hash Table Explained</text>

                        <!-- List lookup -->
                        <rect x="50" y="55" width="370" height="330" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="12"/>
                        <text x="235" y="85" text-anchor="middle" fill="#ef4444" font-size="17" font-weight="bold">❌ List: O(n) lookup</text>
                        <text x="235" y="107" text-anchor="middle" fill="#94a3b8" font-size="12">Scans every item until found</text>

                        <text x="80" y="140" fill="#e2e8f0" font-size="12">"Find 'carol' in list of 1000 names:"</text>
                        <text x="80" y="165" fill="#ef4444" font-size="12">Check [0]: 'alice'? No.</text>
                        <text x="80" y="185" fill="#ef4444" font-size="12">Check [1]: 'bob'?   No.</text>
                        <text x="80" y="205" fill="#ef4444" font-size="12">Check [2]: 'carol'? YES! (found at 3rd)</text>
                        <text x="80" y="230" fill="#94a3b8" font-size="12">Worst case: check all 1000!</text>

                        <rect x="70" y="255" width="310" height="110" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="8"/>
                        <text x="225" y="280" text-anchor="middle" fill="#ef4444" font-size="14">Performance</text>
                        <text x="225" y="305" text-anchor="middle" fill="#e2e8f0" font-size="13">10 items: 10 checks</text>
                        <text x="225" y="325" text-anchor="middle" fill="#e2e8f0" font-size="13">1,000 items: 1,000 checks</text>
                        <text x="225" y="345" text-anchor="middle" fill="#e2e8f0" font-size="13">1,000,000: 1 million checks!</text>

                        <!-- Set lookup -->
                        <rect x="480" y="55" width="370" height="330" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="665" y="85" text-anchor="middle" fill="#10b981" font-size="17" font-weight="bold">✅ Set: O(1) lookup</text>
                        <text x="665" y="107" text-anchor="middle" fill="#94a3b8" font-size="12">Uses hash to jump directly to item</text>

                        <text x="510" y="140" fill="#e2e8f0" font-size="12">"Find 'carol' in set of 1000 names:"</text>
                        <text x="510" y="165" fill="#10b981" font-size="12">hash("carol") = 7293...</text>
                        <text x="510" y="185" fill="#10b981" font-size="12">Jump to bucket 7293</text>
                        <text x="510" y="205" fill="#10b981" font-size="12">'carol' found! DONE. ✅</text>
                        <text x="510" y="230" fill="#10b981" font-size="12">Always just 1-2 lookups!</text>

                        <rect x="500" y="255" width="310" height="110" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="655" y="280" text-anchor="middle" fill="#10b981" font-size="14">Performance</text>
                        <text x="655" y="305" text-anchor="middle" fill="#e2e8f0" font-size="13">10 items: ~1 check</text>
                        <text x="655" y="325" text-anchor="middle" fill="#e2e8f0" font-size="13">1,000 items: ~1 check</text>
                        <text x="655" y="345" text-anchor="middle" fill="#e2e8f0" font-size="13">1,000,000: still ~1 check! 🚀</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">🎯 Top 5 Real-World Set Use Cases</h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Remove Duplicates from a List</h5>
                            <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
raw_emails = ["a@x.com","b@x.com","a@x.com","c@x.com"]
unique_emails = list(set(raw_emails))
# Order not preserved — use dict.fromkeys() if order matters:
unique_ordered = list(dict.fromkeys(raw_emails))</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Fast "In" Checking (Blocklist/Allowlist)</h5>
                            <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
blocked_users = {"spammer1", "bot99", "abuse123"}  # set!
# Instant check regardless of how many blocked users
if username in blocked_users:   # O(1)!
    deny_access()</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>Mutual Friends / Recommendations</h5>
                            <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
user_A_friends = {"bob", "carol", "dave"}
user_B_friends = {"carol", "dave", "eve"}
mutual    = user_A_friends & user_B_friends  # {"carol","dave"}
suggest_to_A = user_B_friends - user_A_friends  # {"eve"}</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5>Find Common/Unique Elements</h5>
                            <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
survey_A = {"python", "javascript", "sql"}
survey_B = {"python", "rust", "sql", "go"}
both_know   = survey_A & survey_B   # {"python","sql"}
only_in_A   = survey_A - survey_B   # {"javascript"}
all_skills  = survey_A | survey_B</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">5</div>
                        <div class="step-content">
                            <h5>Tag/Permission System</h5>
                            <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
user_permissions = {"read", "write"}
required_perms   = {"read", "execute"}
can_proceed = required_perms.issubset(user_permissions)  # False
missing     = required_perms - user_permissions           # {"execute"}</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# SET PERFORMANCE & USE CASES

import time

print("=" * 65)
print("⚡ SET PERFORMANCE & REAL-WORLD USE CASES")
print("=" * 65)
print()

# Performance comparison: list vs set lookup
size = 10000
big_list = list(range(size))
big_set  = set(range(size))
target   = size - 1   # worst case for list (last element)

# Time list lookup
start = time.time()
for _ in range(1000):
    _ = target in big_list
list_time = (time.time() - start) * 1000

# Time set lookup
start = time.time()
for _ in range(1000):
    _ = target in big_set
set_time = (time.time() - start) * 1000

print(f"List lookup (1000x): {list_time:.2f}ms")
print(f"Set  lookup (1000x): {set_time:.2f}ms")
speedup = list_time / set_time if set_time > 0 else 999
print(f"Set is ~{speedup:.0f}x faster!")
print()

# USE CASE 1: Remove duplicates
print("USE CASE 1: Remove Duplicates")
raw = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]
unique = sorted(set(raw))
print(f"  Raw: {raw}")
print(f"  Unique sorted: {unique}")
print()

# USE CASE 2: Allowlist
print("USE CASE 2: Content Filter")
allowed_tags = {"python", "tutorial", "coding", "beginner"}
post_tags    = ["python", "hacking", "tutorial", "virus"]
safe_tags    = [t for t in post_tags if t in allowed_tags]
print(f"  Post tags: {post_tags}")
print(f"  Safe tags: {safe_tags}")
print()

# USE CASE 3: Social Network
print("USE CASE 3: Social Recommendations")
zara_friends = {"alice", "bob", "carol"}
maya_friends = {"carol", "dave", "alice", "eve"}
mutual   = zara_friends & maya_friends
suggest  = maya_friends - zara_friends
print(f"  Mutual friends: {mutual}")
print(f"  Suggestions for Zara: {suggest}")
print()

# USE CASE 4: Permissions
print("USE CASE 4: Permission Checker")
user_perms     = {"read", "write", "upload"}
admin_perms    = {"read", "write", "upload", "delete", "admin"}
needed         = {"write", "delete"}
has_access     = needed.issubset(user_perms)
missing        = needed - user_perms
print(f"  User has: {user_perms}")
print(f"  Needs:    {needed}")
print(f"  Access:   {has_access}")
print(f"  Missing:  {missing}")`,
                explanation: `⚡ <strong>Set Performance & Use Cases Mastered!</strong><br><br>

<strong>Why Sets are O(1):</strong><br>
Hash tables — jump directly to item!<br>
Same speed for 10 or 10 million items!<br><br>

<strong>5 Best Use Cases:</strong><br>
1. Remove duplicates<br>
2. Fast blocklist/allowlist<br>
3. Mutual friends<br>
4. Find common elements<br>
5. Permission system<br><br>

<strong>Zara's Insight:</strong><br>
"Sets made my app 100x faster!" ⚡`
            }
        },

    ], // end sections

    practiceExercises: [
        { id: "ex1", difficulty: "Easy", title: "Exercise 1: Create Sets",
          description: "Create sets using literals and set()",
          starterCode: `# Create: a set of 5 colours, a set from a list with duplicates
# Show type and length
`,
          solution: `colours = {"red", "blue", "green", "yellow", "purple"}
print(f"Colours set: {colours}")
print(f"Type: {type(colours)}, Length: {len(colours)}")

# From list with duplicates
raw = [1, 2, 3, 2, 1, 4, 3, 5]
unique = set(raw)
print(f"From list {raw}")
print(f"Set: {unique} (duplicates removed!)")

# Empty set
empty = set()
print(f"Empty set: {empty}, type: {type(empty)}")`,
          explanation: "Sets created! Remember: use set() not {} for empty sets! 🎯" },

        { id: "ex2", difficulty: "Easy", title: "Exercise 2: Add & Remove",
          description: "Use add, update, remove, discard",
          starterCode: `followers = {"alice", "bob"}
# Add charlie, update with ["dave","eve"], remove alice, discard nobody
`,
          solution: `followers = {"alice", "bob"}
print(f"Start: {followers}")

followers.add("charlie")
print(f"add('charlie'): {followers}")

followers.update(["dave", "eve"])
print(f"update: {followers}")

followers.remove("alice")
print(f"remove('alice'): {followers}")

followers.discard("nobody")  # no error!
print(f"discard('nobody'): {followers} (no error!)")

# Difference between remove and discard:
try:
    followers.remove("nobody")
except KeyError as e:
    print(f"remove('nobody') → KeyError: {e}")`,
          explanation: "Modification methods mastered! discard is safer than remove! 🎯" },

        { id: "ex3", difficulty: "Easy", title: "Exercise 3: Membership Testing",
          description: "Test membership speed advantage of sets",
          starterCode: `fruits = {"apple", "banana", "cherry", "date", "elderberry"}
# Check for: apple, mango, cherry using in and not in
`,
          solution: `fruits = {"apple", "banana", "cherry", "date", "elderberry"}
print(f"Fruits: {fruits}")
print()

checks = ["apple", "mango", "cherry", "grape", "banana"]
for fruit in checks:
    found = fruit in fruits
    icon = "✅" if found else "❌"
    print(f"  {icon} '{fruit}' in fruits: {found}")

print()
print(f"'mango' not in fruits: {'mango' not in fruits}")`,
          explanation: "O(1) membership testing — instant regardless of set size! ⚡" },

        { id: "ex4", difficulty: "Easy", title: "Exercise 4: Union & Intersection",
          description: "Find mutual followers and all followers",
          starterCode: `alice_followers = {"bob", "carol", "dave"}
bob_followers   = {"carol", "eve", "frank"}
# Find: all followers, mutual followers
`,
          solution: `alice_followers = {"bob", "carol", "dave"}
bob_followers   = {"carol", "eve", "frank"}

all_followers = alice_followers | bob_followers
mutual        = alice_followers & bob_followers

print(f"Alice: {alice_followers}")
print(f"Bob:   {bob_followers}")
print(f"All followers (union):       {all_followers}")
print(f"Mutual followers (intersect): {mutual}")

# Using methods (same result)
print(f"Via .union():        {alice_followers.union(bob_followers)}")
print(f"Via .intersection(): {alice_followers.intersection(bob_followers)}")`,
          explanation: "Union and intersection — the heart of social graph analysis! 👥" },

        { id: "ex5", difficulty: "Easy", title: "Exercise 5: Difference Operations",
          description: "Find exclusive followers using set difference",
          starterCode: `team_A = {"alice", "bob", "carol", "dave"}
team_B = {"carol", "dave", "eve",  "frank"}
# Find: only in A, only in B, in neither (sym diff)
`,
          solution: `team_A = {"alice", "bob", "carol", "dave"}
team_B = {"carol", "dave", "eve", "frank"}

only_A   = team_A - team_B
only_B   = team_B - team_A
both     = team_A & team_B
exclusive = team_A ^ team_B

print(f"Team A: {team_A}")
print(f"Team B: {team_B}")
print(f"Only in A:    {only_A}")
print(f"Only in B:    {only_B}")
print(f"In both:      {both}")
print(f"Exclusive (^): {exclusive}")`,
          explanation: "Difference mastered! A - B is what A has that B doesn't! 🔢" },

        { id: "ex6", difficulty: "Easy", title: "Exercise 6: Remove List Duplicates",
          description: "Use sets to clean up messy lists",
          starterCode: `emails = ["a@x.com","b@x.com","a@x.com","c@x.com","b@x.com"]
# Remove duplicates, keep sorted order
`,
          solution: `emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com", "b@x.com"]
print(f"Original ({len(emails)} items): {emails}")

# Simple dedup (order may change)
unique_set = set(emails)
print(f"Via set() ({len(unique_set)} items): {unique_set}")

# Sorted dedup
unique_sorted = sorted(set(emails))
print(f"Sorted: {unique_sorted}")

# Preserve original order using dict.fromkeys
unique_ordered = list(dict.fromkeys(emails))
print(f"Order preserved: {unique_ordered}")`,
          explanation: "Deduplication mastered! set() is the fastest way to remove duplicates! 🎯" },

        { id: "ex7", difficulty: "Medium", title: "Exercise 7: Tag System",
          description: "Build a post tag search using set operations",
          starterCode: `posts = [
    {"title": "Python Basics",  "tags": {"python","tutorial","beginner"}},
    {"title": "Web Dev",        "tags": {"python","web","flask"}},
    {"title": "Data Science",   "tags": {"python","data","pandas"}},
]
# Find posts that have "python" AND "tutorial" tags
`,
          solution: `posts = [
    {"title": "Python Basics",  "tags": {"python","tutorial","beginner"}},
    {"title": "Web Dev",        "tags": {"python","web","flask"}},
    {"title": "Data Science",   "tags": {"python","data","pandas"}},
]

search = {"python", "tutorial"}  # must have BOTH

print(f"Searching for posts with ALL tags: {search}")
print()
for post in posts:
    has_all = search.issubset(post["tags"])
    has_any = bool(search & post["tags"])
    print(f"  {post['title']}")
    print(f"    has ALL: {has_all}  |  has ANY: {has_any}")
    if has_all:
        print(f"    ✅ MATCH!")`,
          explanation: "Tag system built with issubset! Perfect for content filtering! 🏷️" },

        { id: "ex8", difficulty: "Medium", title: "Exercise 8: Permission System",
          description: "Build role-based access control with sets",
          starterCode: `permissions = {
    "admin":  {"read","write","delete","create","admin"},
    "editor": {"read","write","create"},
    "viewer": {"read"},
}
user_role = "editor"
action    = "delete"
# Check if user can perform the action
`,
          solution: `permissions = {
    "admin":  {"read","write","delete","create","admin"},
    "editor": {"read","write","create"},
    "viewer": {"read"},
}
user_role = "editor"
user_perms = permissions[user_role]

print(f"Role: {user_role}")
print(f"Permissions: {user_perms}")
print()

actions = ["read", "write", "delete", "admin"]
for action in actions:
    can = action in user_perms
    icon = "✅" if can else "❌"
    print(f"  {icon} {action}: {can}")

print()
# Check what's missing for promotion
admin_perms = permissions["admin"]
missing = admin_perms - user_perms
print(f"Missing for admin: {missing}")`,
          explanation: "Permission system built with sets! Role-based access in one line! 🔐" },

        { id: "ex9", difficulty: "Medium", title: "Exercise 9: Friends of Friends",
          description: "Implement social recommendations using sets",
          starterCode: `network = {
    "zara":  {"alice", "bob", "carol"},
    "alice": {"zara", "carol", "dave"},
    "bob":   {"zara", "carol", "eve"},
    "carol": {"zara", "alice", "bob", "frank"},
}
# Find friend suggestions for zara (friends of friends not yet friends)
`,
          solution: `network = {
    "zara":  {"alice", "bob", "carol"},
    "alice": {"zara", "carol", "dave"},
    "bob":   {"zara", "carol", "eve"},
    "carol": {"zara", "alice", "bob", "frank"},
}

user = "zara"
my_friends = network[user]
print(f"{user}'s friends: {my_friends}")
print()

# Gather all friends-of-friends
fof = set()
for friend in my_friends:
    fof |= network.get(friend, set())

suggestions = fof - my_friends - {user}  # exclude self and existing friends

print(f"Friends of friends: {fof}")
print(f"Already friends: {my_friends}")
print(f"Suggestions: {suggestions}")`,
          explanation: "Friend-of-friend recommendations using set union and difference! 👥" },

        { id: "ex10", difficulty: "Medium", title: "Exercise 10: Set Comprehension",
          description: "Use set comprehensions to filter and transform",
          starterCode: `words = ["hello","world","python","hi","code","programming","set"]
# 1. Unique word lengths
# 2. Words longer than 4 chars (as uppercase set)
`,
          solution: `words = ["hello","world","python","hi","code","programming","set"]
print(f"Words: {words}")
print()

# Unique lengths
lengths = {len(w) for w in words}
print(f"Unique lengths: {sorted(lengths)}")

# Long words uppercase
long_upper = {w.upper() for w in words if len(w) > 4}
print(f"Long words (upper): {long_upper}")

# Unique first letters
first_letters = {w[0] for w in words}
print(f"First letters used: {sorted(first_letters)}")

# Vowel-starting words
vowels = set("aeiou")
vowel_words = {w for w in words if w[0] in vowels}
print(f"Starting with vowel: {vowel_words}")`,
          explanation: "Set comprehensions mastered! {expr for x in iter if cond} 🎯" },

        { id: "ex11", difficulty: "Medium", title: "Exercise 11: Subset & Superset",
          description: "Use issubset, issuperset, isdisjoint",
          starterCode: `required = {"python", "sql", "git"}
candidate_A = {"python", "sql", "git", "docker"}
candidate_B = {"python", "javascript"}
# Check if each candidate meets requirements
`,
          solution: `required    = {"python", "sql", "git"}
candidate_A = {"python", "sql", "git", "docker"}
candidate_B = {"python", "javascript"}
candidate_C = {"java", "c++", "rust"}

candidates = {
    "Alice": candidate_A,
    "Bob":   candidate_B,
    "Carol": candidate_C,
}

print(f"Required skills: {required}")
print()
for name, skills in candidates.items():
    qualifies = required.issubset(skills)
    missing   = required - skills
    extra     = skills - required
    icon = "✅" if qualifies else "❌"
    print(f"  {icon} {name}: {skills}")
    if not qualifies:
        print(f"     Missing: {missing}")
    else:
        print(f"     Extra skills: {extra}")`,
          explanation: "issubset() for requirements checking — clean and Pythonic! 🏆" },

        { id: "ex12", difficulty: "Medium", title: "Exercise 12: Set from String",
          description: "Analyse character sets of strings",
          starterCode: `word1 = "listen"
word2 = "silent"
word3 = "hello"
# Check if word1 and word2 are anagrams using sets
`,
          solution: `word1 = "listen"
word2 = "silent"
word3 = "hello"

chars1 = set(word1)
chars2 = set(word2)
chars3 = set(word3)

print(f"'{word1}' chars: {chars1}")
print(f"'{word2}' chars: {chars2}")
print(f"'{word3}' chars: {chars3}")
print()

# Note: sorted() of chars is better for full anagram check
is_anagram_12 = sorted(word1) == sorted(word2)
is_anagram_13 = sorted(word1) == sorted(word3)
print(f"'{word1}' and '{word2}' anagrams: {is_anagram_12}")
print(f"'{word1}' and '{word3}' anagrams: {is_anagram_13}")

# Shared characters
shared = chars1 & chars3
print(f"Shared chars between '{word1}' and '{word3}': {shared}")`,
          explanation: "Sets for character analysis! sorted() needed for full anagram check! 📝" },

        { id: "ex13", difficulty: "Medium", title: "Exercise 13: Multi-Set Operations Chain",
          description: "Chain multiple set operations together",
          starterCode: `python_devs = {"alice","bob","carol","diana"}
js_devs     = {"bob","carol","eve","frank"}
sql_devs    = {"carol","diana","grace","alice"}
# Find: full-stack (all 3), web-only (python+js not sql), unicorns (all 3)
`,
          solution: `python_devs = {"alice","bob","carol","diana"}
js_devs     = {"bob","carol","eve","frank"}
sql_devs    = {"carol","diana","grace","alice"}

full_stack  = python_devs & js_devs & sql_devs
web_devs    = (python_devs & js_devs) - sql_devs
all_devs    = python_devs | js_devs | sql_devs
only_python = python_devs - js_devs - sql_devs
only_sql    = sql_devs - python_devs - js_devs

print(f"All devs:         {all_devs}")
print(f"Full-stack (all): {full_stack}")
print(f"Web-only (py+js): {web_devs}")
print(f"Python only:      {only_python}")
print(f"SQL only:         {only_sql}")`,
          explanation: "Chained set operations — complex analysis in one clean expression! 🔢" },

        { id: "ex14", difficulty: "Hard", title: "Exercise 14: Common Elements Across Many Sets",
          description: "Find items present in ALL sets using reduce",
          starterCode: `survey_responses = [
    {"python", "sql", "git"},
    {"python", "javascript", "sql"},
    {"python", "sql", "docker"},
    {"python", "sql", "kubernetes"},
]
# Find skills known by ALL respondents
`,
          solution: `from functools import reduce

survey_responses = [
    {"python", "sql", "git"},
    {"python", "javascript", "sql"},
    {"python", "sql", "docker"},
    {"python", "sql", "kubernetes"},
]

# Method 1: reduce with intersection
universal = reduce(lambda a, b: a & b, survey_responses)
print(f"Known by ALL: {universal}")

# Method 2: manual loop
common = survey_responses[0].copy()
for resp in survey_responses[1:]:
    common &= resp
print(f"Via loop:    {common}")

# Any skill (union)
any_skill = reduce(lambda a, b: a | b, survey_responses)
print(f"Any skill mentioned: {any_skill}")

# Skills known by at least 2
from collections import Counter
all_skills = [s for resp in survey_responses for s in resp]
counts = Counter(all_skills)
known_by_2_plus = {s for s, c in counts.items() if c >= 2}
print(f"Known by 2+: {known_by_2_plus}")`,
          explanation: "reduce + intersection — find universal elements across any number of sets! 🎯" },

        { id: "ex15", difficulty: "Hard", title: "Exercise 15: Word Frequency & Unique Words",
          description: "Analyse text using sets for unique word tracking",
          starterCode: `text1 = "python is great and python is fun"
text2 = "javascript is fast and javascript is popular"
# Find: unique words in each, words in both, exclusive to each
`,
          solution: `text1 = "python is great and python is fun"
text2 = "javascript is fast and javascript is popular"

words1 = set(text1.split())
words2 = set(text2.split())

print(f"Text1 unique words: {words1}")
print(f"Text2 unique words: {words2}")
print()
print(f"Common words:   {words1 & words2}")
print(f"Only in text1:  {words1 - words2}")
print(f"Only in text2:  {words2 - words1}")
print(f"All unique:     {words1 | words2}")
print()

# Similarity score (Jaccard index)
intersection = len(words1 & words2)
union = len(words1 | words2)
jaccard = intersection / union
print(f"Jaccard similarity: {jaccard:.2f} ({jaccard*100:.0f}%)")`,
          explanation: "Jaccard similarity using set intersection/union — used in real NLP! 📊" },

        { id: "ex16", difficulty: "Hard", title: "Exercise 16: Graph Traversal with Sets",
          description: "Use sets for BFS visited tracking",
          starterCode: `graph = {
    "A": {"B","C"},
    "B": {"A","D","E"},
    "C": {"A","F"},
    "D": {"B"},
    "E": {"B","F"},
    "F": {"C","E"},
}
# BFS from A — track visited as a set
`,
          solution: `graph = {
    "A": {"B","C"},
    "B": {"A","D","E"},
    "C": {"A","F"},
    "D": {"B"},
    "E": {"B","F"},
    "F": {"C","E"},
}

from collections import deque

def bfs(graph, start):
    visited = set()       # SET for O(1) check!
    queue   = deque([start])
    order   = []
    
    while queue:
        node = queue.popleft()
        if node in visited:    # O(1) check!
            continue
        visited.add(node)
        order.append(node)
        for neighbor in sorted(graph[node] - visited):
            queue.append(neighbor)
    
    return visited, order

visited, order = bfs(graph, "A")
print(f"Visited: {visited}")
print(f"BFS order: {order}")

# Find connected components
def find_components(graph):
    all_nodes = set(graph.keys())
    seen = set()
    components = []
    for node in all_nodes:
        if node not in seen:
            v, _ = bfs(graph, node)
            components.append(v)
            seen |= v
    return components

print(f"Connected: {find_components(graph)}")`,
          explanation: "Sets power graph algorithms! O(1) 'visited' checks make BFS efficient! 🕸️" },

        { id: "ex17", difficulty: "Hard", title: "Exercise 17: Zara's Complete Tag Platform",
          description: "Build a full tagging system with set operations",
          starterCode: `# Build a tag-based content platform:
# - Add posts with tags
# - Search by tags (AND/OR logic)
# - Find related posts (shared tags)
`,
          solution: `class TagPlatform:
    def __init__(self):
        self.posts = []
    
    def add_post(self, title, tags):
        self.posts.append({"title": title, "tags": set(tags)})
    
    def search_and(self, tags):
        """Posts that have ALL given tags"""
        required = set(tags)
        return [p for p in self.posts if required.issubset(p["tags"])]
    
    def search_or(self, tags):
        """Posts that have ANY of the given tags"""
        wanted = set(tags)
        return [p for p in self.posts if p["tags"] & wanted]
    
    def related(self, title):
        """Posts sharing most tags with given post"""
        target = next((p for p in self.posts if p["title"] == title), None)
        if not target:
            return []
        scored = []
        for p in self.posts:
            if p["title"] == title:
                continue
            common = len(target["tags"] & p["tags"])
            if common:
                scored.append((p["title"], common, target["tags"] & p["tags"]))
        return sorted(scored, key=lambda x: -x[1])
    
    def all_tags(self):
        return set().union(*[p["tags"] for p in self.posts])

platform = TagPlatform()
platform.add_post("Python for Beginners",  ["python","tutorial","beginner"])
platform.add_post("Advanced Python",       ["python","advanced","oop"])
platform.add_post("Web Dev with Flask",    ["python","web","flask","tutorial"])
platform.add_post("React Tutorial",        ["javascript","web","tutorial"])
platform.add_post("Data with Pandas",      ["python","data","pandas"])

print("ALL TAGS:", platform.all_tags())
print()
print("Search AND ['python','tutorial']:")
for p in platform.search_and(["python","tutorial"]):
    print(f"  - {p['title']}")
print()
print("Search OR ['web','data']:")
for p in platform.search_or(["web","data"]):
    print(f"  - {p['title']}")
print()
print("Related to 'Python for Beginners':")
for title, count, shared in platform.related("Python for Beginners"):
    print(f"  {title} ({count} shared: {shared})")`,
          explanation: "Complete tag platform! Sets power everything — search, filter, relate! 🎯" },

        { id: "ex18", difficulty: "Hard", title: "Exercise 18: Deduplication Pipeline",
          description: "Build a data cleaning pipeline using sets",
          starterCode: `# Build a pipeline that processes a stream of user records
# and deduplicates by email while tracking stats
records = [
    {"name":"Alice","email":"a@x.com","tags":["python","web"]},
    {"name":"Bob",  "email":"b@x.com","tags":["python","data"]},
    {"name":"Alice","email":"a@x.com","tags":["python","ai"]},   # duplicate email
    {"name":"Carol","email":"c@x.com","tags":["web","design"]},
    {"name":"Bob",  "email":"b@x.com","tags":["ml"]},            # duplicate email
]
`,
          solution: `records = [
    {"name":"Alice","email":"a@x.com","tags":["python","web"]},
    {"name":"Bob",  "email":"b@x.com","tags":["python","data"]},
    {"name":"Alice","email":"a@x.com","tags":["python","ai"]},
    {"name":"Carol","email":"c@x.com","tags":["web","design"]},
    {"name":"Bob",  "email":"b@x.com","tags":["ml"]},
]

seen_emails  = set()
unique_users = []
duplicates   = []
all_tags     = set()

for record in records:
    email = record["email"]
    if email in seen_emails:    # O(1) check!
        duplicates.append(record)
    else:
        seen_emails.add(email)
        # Merge all tags for this user
        user = dict(record)
        user["tags"] = set(record["tags"])
        unique_users.append(user)
        all_tags |= user["tags"]

# Merge tags for duplicates
for dup in duplicates:
    for user in unique_users:
        if user["email"] == dup["email"]:
            user["tags"] |= set(dup["tags"])

print(f"Total records: {len(records)}")
print(f"Unique users:  {len(unique_users)}")
print(f"Duplicates:    {len(duplicates)}")
print(f"All tags:      {all_tags}")
print()
for user in unique_users:
    print(f"  {user['name']} ({user['email']}): {user['tags']}")`,
          explanation: "Deduplication pipeline with sets — O(1) seen_emails check is the key! 🔄" },

        { id: "ex19", difficulty: "Hard", title: "Exercise 19: frozenset Use Cases",
          description: "Use frozensets as dict keys and in sets",
          starterCode: `# Build a route deduplication system using frozensets as dict keys
# (routes are bidirectional: A→B same as B→A)
routes = [("A","B"),("B","C"),("A","B"),("C","B"),("D","E")]
`,
          solution: `routes = [("A","B"),("B","C"),("A","B"),("C","B"),("D","E")]

# frozenset treats A→B and B→A as same route!
seen_routes  = set()
unique_routes = []
dupes = []

for route in routes:
    key = frozenset(route)  # frozenset(("A","B")) == frozenset(("B","A"))
    if key in seen_routes:
        dupes.append(route)
    else:
        seen_routes.add(key)
        unique_routes.append(route)

print(f"Raw routes:    {routes}")
print(f"Unique routes: {unique_routes}")
print(f"Duplicates:    {dupes}")
print()

# Using frozensets as dict keys (route metadata)
route_meta = {}
distances = {
    frozenset(("A","B")): 5,
    frozenset(("B","C")): 3,
    frozenset(("D","E")): 8,
}
print("Route distances:")
for route, dist in distances.items():
    a, b = tuple(route)
    print(f"  {a}↔{b}: {dist} km")
print(f"  A→B dist: {distances[frozenset(('A','B'))]} km")
print(f"  B→A dist: {distances[frozenset(('B','A'))]} km  (same key!)")`,
          explanation: "frozenset as dict key — bidirectional route dedup in one elegant trick! 🗺️" },

        { id: "ex20", difficulty: "Hard", title: "Exercise 20: Zara's Complete Social Network",
          description: "Build a full social network using all set concepts!",
          starterCode: `# Build Zara's social platform with:
# - Follow/unfollow system
# - Mutual friends, suggestions
# - Shared interests
# - Tag-based discovery
`,
          solution: `class SocialNetwork:
    def __init__(self):
        self.users     = {}   # name → {"followers","following","interests","posts"}
    
    def add_user(self, name, interests=None):
        self.users[name] = {
            "followers":  set(),
            "following":  set(),
            "interests":  set(interests or []),
            "posts":      [],
        }
    
    def follow(self, follower, target):
        self.users[target]["followers"].add(follower)
        self.users[follower]["following"].add(target)
    
    def unfollow(self, follower, target):
        self.users[target]["followers"].discard(follower)
        self.users[follower]["following"].discard(target)
    
    def mutual_followers(self, a, b):
        return self.users[a]["followers"] & self.users[b]["followers"]
    
    def suggest_follows(self, user, n=3):
        my_following = self.users[user]["following"]
        # Friends of friends
        fof = set()
        for f in my_following:
            fof |= self.users[f]["following"]
        candidates = fof - my_following - {user}
        return candidates
    
    def interest_match(self, a, b):
        return self.users[a]["interests"] & self.users[b]["interests"]
    
    def discover_by_interest(self, user, tag):
        return {name for name, data in self.users.items()
                if tag in data["interests"] and name != user}
    
    def stats(self, user):
        u = self.users[user]
        return {
            "followers":  len(u["followers"]),
            "following":  len(u["following"]),
            "interests":  u["interests"],
        }

net = SocialNetwork()
for name, interests in [
    ("zara",  ["python","music","travel"]),
    ("alice", ["python","art","music"]),
    ("bob",   ["travel","photography"]),
    ("carol", ["python","data","music"]),
    ("dave",  ["music","art","film"]),
]:
    net.add_user(name, interests)

# Build network
for f, t in [("zara","alice"),("zara","bob"),("alice","carol"),
             ("bob","carol"),("carol","dave"),("alice","zara")]:
    net.follow(f, t)

print("ZARA'S NETWORK STATS:")
s = net.stats("zara")
for k, v in s.items():
    print(f"  {k}: {v}")

print()
print("SUGGESTIONS FOR ZARA:")
for suggestion in net.suggest_follows("zara"):
    shared = net.interest_match("zara", suggestion)
    print(f"  → {suggestion} (shared interests: {shared})")

print()
print("PYTHON COMMUNITY:")
python_users = net.discover_by_interest("zara", "python")
print(f"  {python_users}")`,
          explanation: `🎉 <strong>COMPLETE SOCIAL NETWORK!</strong><br><br>

All set concepts used:<br>
• .add()/.discard() for follow/unfollow<br>
• & for mutual friends and interests<br>
• | for union of networks<br>
• - for suggestions (exclude existing)<br>
• Set comprehensions for discovery<br><br>

<strong>Zara's app is live! 👥🏆</strong>` }
    ],

    summary: `
        <h3>🎉 Sets Mastered!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4 style="font-size:20px;">Everything You Learned!</h4>
                <ul style="font-size:15px;line-height:1.8;margin-left:20px;margin-top:8px;">
                    <li>✅ Set anatomy: unordered, unique, mutable, hashable items only</li>
                    <li>✅ Creating: literals {}, set(), set comprehensions</li>
                    <li>✅ Modifying: add, update, remove, discard, pop, clear</li>
                    <li>✅ Set math: | &amp; - ^ (union, intersect, diff, sym-diff)</li>
                    <li>✅ Relations: issubset, issuperset, isdisjoint</li>
                    <li>✅ Performance: O(1) lookup via hash tables</li>
                    <li>✅ frozenset: immutable sets, usable as dict keys</li>
                    <li>✅ 20 exercises from basics to full social network!</li>
                </ul>
                <p style="font-size:17px;margin-top:14px;font-weight:bold;color:var(--success);">
                    Zara says: "Sets made my social network blazing fast!" 👥
                </p>
            </div>
        </div>
    `
};

console.log("✅ ULTIMATE Sets module loaded — Zara's Social Network is online!");