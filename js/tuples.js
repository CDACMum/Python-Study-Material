// 📦📦📦 PYTHON TUPLES – ULTIMATE COMPREHENSIVE GUIDE 📦📦📦
// The most detailed, beginner-friendly guide to Python Tuples!
// Featuring: Sarah's Coordinate System, 6 Sections, Animations, 20 Exercises!

var tuples = {
    title: "Python Tuples – Complete Mastery",
    description: "Master Python Tuples with Sarah's Coordinate System!",
    breadcrumb: ["Data Structures", "Tuples"],

    sections: [

        // ─── SECTION 1: INTRO ─────────────────────────────────────
        {
            id: "tuples-story-intro",
            title: "🗺️ Sarah's Coordinate System – Introduction to Tuples",
            content: `
                <h3>🗺️ Sarah's Coordinate System – Why We Need Tuples!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🗺️</div>
                        <h4 class="beginner-tip-title">Meet Sarah – Building a Mapping Application!</h4>
                    </div>
                    <p style="font-size:18px;line-height:1.9;color:var(--text-primary);">
                        Sarah is a 23-year-old GIS developer building a mapping application in Python.
                        She quickly realized: coordinates like (latitude, longitude) should NEVER change!
                    </p>
                    <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# ❌ Sarah's first (terrible) attempt using lists:
location = [40.7128, -74.0060]  # New York City
location[0] = 0  # OOPS! Someone accidentally changed latitude! 😱
# Now the location is broken!</pre>
                    <p style="font-size:17px;line-height:1.9;color:var(--text-primary);margin-top:10px;">
                        <strong>The solution: Tuples!</strong> Immutable sequences that protect your data
                        from accidental changes. Perfect for coordinates, RGB colors, database records, and more!
                    </p>
                </div>

                <div class="visual-container">
                    <h4>📦 What Is a Tuple? — Visual Comparison</h4>
                    <svg viewBox="0 0 900 520" style="max-width:100%;height:auto;">
                        <rect width="900" height="520" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">Tuple vs List – Side by Side</text>
                        
                        <!-- Left: List (Mutable) -->
                        <rect x="50" y="60" width="380" height="200" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="240" y="88" text-anchor="middle" fill="#ef4444" font-size="16" font-weight="bold">❌ LIST (Mutable - Can Change)</text>
                        
                        <text x="70" y="115" fill="#e2e8f0" font-size="13" font-family="monospace">coords = [40.7128, -74.0060]</text>
                        <text x="70" y="140" fill="#e2e8f0" font-size="13" font-family="monospace">coords[0] = 0  # ✅ Allowed!</text>
                        <text x="70" y="165" fill="#ef4444" font-size="13" font-family="monospace">print(coords)  # [0, -74.006]</text>
                        <text x="70" y="190" fill="#ef4444" font-size="12">❌ Coordinates changed accidentally!</text>
                        <text x="70" y="215" fill="#94a3b8" font-size="12">Use when: Data needs to change</text>
                        <text x="70" y="235" fill="#94a3b8" font-size="12">Square brackets: []</text>
                        
                        <!-- Right: Tuple (Immutable) -->
                        <rect x="470" y="60" width="380" height="200" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="660" y="88" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">✅ TUPLE (Immutable - Fixed)</text>
                        
                        <text x="490" y="115" fill="#e2e8f0" font-size="13" font-family="monospace">coords = (40.7128, -74.0060)</text>
                        <text x="490" y="140" fill="#e2e8f0" font-size="13" font-family="monospace">coords[0] = 0  # ❌ ERROR!</text>
                        <text x="490" y="165" fill="#10b981" font-size="13" font-family="monospace"># TypeError: immutable</text>
                        <text x="490" y="190" fill="#10b981" font-size="12">✅ Data is protected!</text>
                        <text x="490" y="215" fill="#94a3b8" font-size="12">Use when: Data must not change</text>
                        <text x="490" y="235" fill="#94a3b8" font-size="12">Parentheses: ()</text>
                        
                        <!-- Benefits -->
                        <rect x="50" y="280" width="800" height="220" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="308" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">Why Use Tuples? (Key Benefits)</text>
                        
                        <text x="80" y="335" fill="#10b981" font-size="13" font-weight="bold">✅ Immutable (Protected):</text>
                        <text x="80" y="353" fill="#e2e8f0" font-size="12">Data can't be changed accidentally</text>
                        
                        <text x="80" y="378" fill="#3b82f6" font-size="13" font-weight="bold">✅ Faster than Lists:</text>
                        <text x="80" y="396" fill="#e2e8f0" font-size="12">Python optimizes tuples for speed</text>
                        
                        <text x="450" y="335" fill="#f59e0b" font-size="13" font-weight="bold">✅ Hashable (Dict Keys):</text>
                        <text x="450" y="353" fill="#e2e8f0" font-size="12">Can be used as dictionary keys</text>
                        
                        <text x="450" y="378" fill="#ec4899" font-size="13" font-weight="bold">✅ Memory Efficient:</text>
                        <text x="450" y="396" fill="#e2e8f0" font-size="12">Uses less memory than lists</text>
                        
                        <text x="80" y="421" fill="#8b5cf6" font-size="13" font-weight="bold">✅ Perfect For:</text>
                        <text x="80" y="439" fill="#e2e8f0" font-size="12">Coordinates, RGB colors, dates, function returns</text>
                        
                        <text x="80" y="464" fill="#06b6d4" font-size="13" font-weight="bold">✅ Multiple Assignment:</text>
                        <text x="80" y="482" fill="#e2e8f0" font-size="12">x, y = (10, 20)  # Unpack values easily!</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Tuple Basics – Syntax & Creation</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Creating tuples
point = (10, 20)              # With parentheses
rgb = 255, 128, 0             # Without parentheses (packing)
single = (42,)                # Single item (needs comma!)
empty = ()                    # Empty tuple

# Accessing items (like lists)
print(point[0])               # 10 (indexing)
print(rgb[-1])                # 0 (negative indexing)
print(point[0:2])             # (10, 20) (slicing)

# Tuple operations
combined = point + rgb        # (10, 20, 255, 128, 0)
repeated = point * 2          # (10, 20, 10, 20)
length = len(point)           # 2

# Unpacking
x, y = point                  # x=10, y=20
r, g, b = rgb                 # r=255, g=128, b=0

# Immutability
# point[0] = 5  # ❌ ERROR! Can't modify!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# SARAH'S COORDINATE SYSTEM – TUPLE INTRODUCTION

print("=" * 65)
print("🗺️ SARAH'S MAPPING APPLICATION")
print("=" * 65)
print()

# Creating tuples - different ways
nyc = (40.7128, -74.0060)         # New York City
tokyo = 35.6762, 139.6503         # Tokyo (no parentheses!)
single_point = (42,)              # Single item - comma required!
empty = ()                        # Empty tuple

print("LOCATIONS:")
print(f"  New York: \${nyc}")
print(f"  Tokyo: \${tokyo}")
print(f"  Single point: \${single_point}")
print(f"  Empty tuple: \${empty}")
print()

# Accessing items
print("ACCESSING COORDINATES:")
print(f"  NYC Latitude: \${nyc[0]}")
print(f"  NYC Longitude: \${nyc[1]}")
print(f"  Last coordinate: \${tokyo[-1]}")
print()

# Tuple operations
print("OPERATIONS:")
route = nyc + tokyo  # Concatenation
print(f"  Route: \${route}")

repeated = nyc * 2
print(f"  Repeated: \${repeated}")

print(f"  Length: \${len(nyc)}")
print()

# Unpacking
lat, lon = nyc
print("UNPACKING:")
print(f"  Latitude: \${lat}")
print(f"  Longitude: \${lon}")
print()

# Immutability test
print("IMMUTABILITY TEST:")
try:
    nyc[0] = 0
except TypeError as e:
    print(f"  ❌ Can't modify tuple: \${e}")
print()

# Key insight
print("KEY BENEFIT:")
print("  Tuples protect coordinates from accidental changes!")
print("  Perfect for fixed data like locations, dates, RGB colors")`,
                explanation: `🗺️ <strong>Tuples Introduction Complete!</strong><br><br>

<strong>What Is a Tuple?</strong><br>
• Ordered, immutable sequence<br>
• Created with () or just commas<br>
• Single item needs trailing comma: (42,)<br>
• Can't be changed after creation<br><br>

<strong>Syntax:</strong><br>
• <code>tuple = (1, 2, 3)</code> or <code>1, 2, 3</code><br>
• Access: <code>tuple[0]</code><br>
• Unpack: <code>a, b = tuple</code><br><br>

<strong>Sarah's Insight:</strong><br>
"Tuples keep coordinates safe from bugs!" 🗺️`
            }
        },

        // ─── SECTION 2: TUPLE OPERATIONS ──────────────────────────
        {
            id: "tuple-operations",
            title: "🔧 Tuple Operations & Methods",
            content: `
                <h3>🔧 Tuple Operations & Methods</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Tuples support many operations similar to lists, but fewer methods since
                    they're immutable. Let's explore what you CAN do with tuples!
                </p>

                <div class="visual-container">
                    <h4>🔧 All Tuple Operations</h4>
                    <svg viewBox="0 0 900 680" style="max-width:100%;height:auto;">
                        <rect width="900" height="680" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Tuple Operations & Methods</text>

                        <!-- Indexing & Slicing -->
                        <rect x="50" y="55" width="800" height="140" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="450" y="83" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">1. Indexing & Slicing (Read-Only)</text>
                        <text x="80" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">t = (10, 20, 30, 40, 50)</text>
                        <text x="80" y="130" fill="#e2e8f0" font-size="13" font-family="monospace">t[0]      # 10  (first)</text>
                        <text x="80" y="150" fill="#e2e8f0" font-size="13" font-family="monospace">t[-1]     # 50  (last)</text>
                        <text x="80" y="170" fill="#e2e8f0" font-size="13" font-family="monospace">t[1:4]    # (20, 30, 40)</text>

                        <!-- Concatenation & Repetition -->
                        <rect x="50" y="210" width="380" height="120" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="240" y="238" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">2. Concatenation (+)</text>
                        <text x="70" y="265" fill="#e2e8f0" font-size="13" font-family="monospace">a = (1, 2)</text>
                        <text x="70" y="285" fill="#e2e8f0" font-size="13" font-family="monospace">b = (3, 4)</text>
                        <text x="70" y="305" fill="#e2e8f0" font-size="13" font-family="monospace">c = a + b  # (1,2,3,4)</text>

                        <rect x="470" y="210" width="380" height="120" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="660" y="238" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">3. Repetition (*)</text>
                        <text x="490" y="265" fill="#e2e8f0" font-size="13" font-family="monospace">t = (1, 2)</text>
                        <text x="490" y="285" fill="#e2e8f0" font-size="13" font-family="monospace">r = t * 3</text>
                        <text x="490" y="305" fill="#e2e8f0" font-size="13" font-family="monospace"># (1, 2, 1, 2, 1, 2)</text>

                        <!-- Methods -->
                        <rect x="50" y="345" width="800" height="140" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="450" y="373" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">4. Tuple Methods (Only 2!)</text>
                        <text x="80" y="400" fill="#f59e0b" font-size="14" font-weight="bold">.count(value)</text>
                        <text x="250" y="400" fill="#e2e8f0" font-size="13">→ Count occurrences</text>
                        <text x="80" y="420" fill="#e2e8f0" font-size="12" font-family="monospace">t = (1, 2, 2, 3); t.count(2)  # 2</text>
                        
                        <text x="80" y="450" fill="#f59e0b" font-size="14" font-weight="bold">.index(value)</text>
                        <text x="250" y="450" fill="#e2e8f0" font-size="13">→ Find first index</text>
                        <text x="80" y="470" fill="#e2e8f0" font-size="12" font-family="monospace">t = (10, 20, 30); t.index(20)  # 1</text>

                        <!-- Membership & Comparison -->
                        <rect x="50" y="500" width="380" height="100" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="240" y="528" text-anchor="middle" fill="#8b5cf6" font-size="16" font-weight="bold">5. Membership (in)</text>
                        <text x="70" y="555" fill="#e2e8f0" font-size="13" font-family="monospace">2 in (1,2,3)  # True</text>
                        <text x="70" y="575" fill="#e2e8f0" font-size="13" font-family="monospace">5 in (1,2,3)  # False</text>

                        <rect x="470" y="500" width="380" height="100" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="660" y="528" text-anchor="middle" fill="#06b6d4" font-size="16" font-weight="bold">6. Comparison</text>
                        <text x="490" y="555" fill="#e2e8f0" font-size="13" font-family="monospace">(1,2) &lt; (1,3)  # True</text>
                        <text x="490" y="575" fill="#e2e8f0" font-size="13" font-family="monospace">(2,1) &gt; (1,3)  # True</text>

                        <!-- Can't do -->
                        <rect x="50" y="615" width="800" height="55" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="450" y="643" text-anchor="middle" fill="#ef4444" font-size="15" font-weight="bold">❌ CANNOT DO (Immutable!)</text>
                        <text x="80" y="662" fill="#ef4444" font-size="12">.append() .remove() .pop() .sort() – All mutating methods don't exist!</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Critical: Tuples Are Immutable!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# ❌ These all cause errors:
t = (1, 2, 3)
t[0] = 5        # TypeError: 'tuple' object does not support item assignment
t.append(4)     # AttributeError: 'tuple' object has no attribute 'append'
t.remove(2)     # AttributeError: 'tuple' object has no attribute 'remove'
del t[0]        # TypeError: 'tuple' object doesn't support item deletion

# ✅ To "modify", create a new tuple:
t = (1, 2, 3)
t = t + (4,)           # Add item: (1, 2, 3, 4)
t = t[:1] + t[2:]      # Remove index 1: (1, 3, 4)
t = (5,) + t[1:]       # Change first: (5, 2, 3, 4)

# Or convert to list, modify, convert back:
lst = list(t)
lst.append(5)
t = tuple(lst)</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# TUPLE OPERATIONS – ALL METHODS

print("=" * 65)
print("🔧 TUPLE OPERATIONS")
print("=" * 65)
print()

# Sample tuple
coords = (10, 20, 30, 20, 40)
print(f"Tuple: \${coords}")
print()

# Indexing
print("INDEXING:")
print(f"  First: \${coords[0]}")
print(f"  Last: \${coords[-1]}")
print(f"  Slice [1:4]: \${coords[1:4]}")
print()

# Methods
print("METHODS:")
print(f"  count(20): \${coords.count(20)}")  # How many 20s?
print(f"  index(30): \${coords.index(30)}")  # First index of 30
print()

# Concatenation
print("CONCATENATION:")
new_coords = (50, 60)
combined = coords + new_coords
print(f"  \${coords} + \${new_coords}")
print(f"  = \${combined}")
print()

# Repetition
print("REPETITION:")
point = (5, 10)
repeated = point * 3
print(f"  \${point} * 3 = \${repeated}")
print()

# Membership
print("MEMBERSHIP:")
print(f"  20 in \${coords}: \${20 in coords}")
print(f"  100 in \${coords}: \${100 in coords}")
print()

# Comparison
print("COMPARISON:")
a = (1, 2, 3)
b = (1, 2, 4)
print(f"  \${a} < \${b}: \${a < b}")
print(f"  \${a} == \${b}: \${a == b}")
print()

# "Modifying" (creating new tuple)
print("'MODIFYING' (NEW TUPLE):")
original = (1, 2, 3)
print(f"  Original: \${original}")

# Add item
modified = original + (4,)
print(f"  Add 4: \${modified}")

# Remove item
modified = original[:1] + original[2:]
print(f"  Remove index 1: \${modified}")

# Change item
modified = (10,) + original[1:]
print(f"  Change first to 10: \${modified}")`,
                explanation: `🔧 <strong>Tuple Operations Mastered!</strong><br><br>

<strong>What You Can Do:</strong><br>
• Index/slice (read-only)<br>
• <code>+</code> concatenate, <code>*</code> repeat<br>
• <code>.count()</code> and <code>.index()</code><br>
• <code>in</code> membership<br>
• Compare with <code>&lt; &gt; ==</code><br><br>

<strong>What You Can't Do:</strong><br>
• Modify items<br>
• append, remove, pop, sort<br><br>

<strong>Sarah's Tip:</strong><br>
"Need to modify? Create a new tuple!" 🗺️`
            }
        },

        // ─── SECTION 3: PACKING/UNPACKING ────────────────────────
        {
            id: "packing-unpacking",
            title: "📦 Tuple Packing & Unpacking",
            content: `
                <h3>📦 Tuple Packing & Unpacking – Python's Superpower!</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Packing and unpacking are unique Python features that make tuples incredibly powerful.
                    This is one of the most elegant parts of Python!
                </p>

                <div class="visual-container">
                    <h4>📦 Packing vs Unpacking</h4>
                    <svg viewBox="0 0 900 520" style="max-width:100%;height:auto;">
                        <rect width="900" height="520" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Tuple Packing & Unpacking</text>
                        
                        <!-- Packing -->
                        <rect x="50" y="60" width="380" height="200" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="240" y="88" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">PACKING (Values → Tuple)</text>
                        
                        <text x="70" y="120" fill="#e2e8f0" font-size="14">Multiple values become tuple:</text>
                        <text x="70" y="145" fill="#f59e0b" font-size="13" font-family="monospace">coords = 10, 20, 30</text>
                        <text x="70" y="170" fill="#e2e8f0" font-size="12">↓</text>
                        <text x="70" y="190" fill="#10b981" font-size="13" font-family="monospace">coords = (10, 20, 30)</text>
                        
                        <text x="70" y="220" fill="#94a3b8" font-size="12">Python automatically creates tuple!</text>
                        <text x="70" y="240" fill="#94a3b8" font-size="12">Parentheses are optional</text>
                        
                        <!-- Unpacking -->
                        <rect x="470" y="60" width="380" height="200" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="660" y="88" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">UNPACKING (Tuple → Values)</text>
                        
                        <text x="490" y="120" fill="#e2e8f0" font-size="14">Tuple splits into variables:</text>
                        <text x="490" y="145" fill="#f59e0b" font-size="13" font-family="monospace">x, y, z = (10, 20, 30)</text>
                        <text x="490" y="170" fill="#e2e8f0" font-size="12">↓</text>
                        <text x="490" y="190" fill="#3b82f6" font-size="13" font-family="monospace">x=10, y=20, z=30</text>
                        
                        <text x="490" y="220" fill="#94a3b8" font-size="12">Each variable gets one value!</text>
                        <text x="490" y="240" fill="#94a3b8" font-size="12">Must match number of items</text>
                        
                        <!-- Advanced Unpacking -->
                        <rect x="50" y="280" width="800" height="220" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="10"/>
                        <text x="450" y="308" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">Advanced Unpacking Patterns</text>
                        
                        <text x="80" y="335" fill="#10b981" font-size="13" font-weight="bold">1. Star Operator (*rest):</text>
                        <text x="80" y="355" fill="#e2e8f0" font-size="12" font-family="monospace">first, *middle, last = (1, 2, 3, 4, 5)</text>
                        <text x="80" y="373" fill="#94a3b8" font-size="11">first=1, middle=[2,3,4], last=5</text>
                        
                        <text x="80" y="398" fill="#3b82f6" font-size="13" font-weight="bold">2. Ignore Values (_):</text>
                        <text x="80" y="418" fill="#e2e8f0" font-size="12" font-family="monospace">x, _, z = (10, 20, 30)</text>
                        <text x="80" y="436" fill="#94a3b8" font-size="11">x=10, z=30 (ignore 20)</text>
                        
                        <text x="450" y="335" fill="#ec4899" font-size="13" font-weight="bold">3. Nested Unpacking:</text>
                        <text x="450" y="355" fill="#e2e8f0" font-size="12" font-family="monospace">(a, b), (c, d) = ((1,2), (3,4))</text>
                        <text x="450" y="373" fill="#94a3b8" font-size="11">a=1, b=2, c=3, d=4</text>
                        
                        <text x="450" y="398" fill="#8b5cf6" font-size="13" font-weight="bold">4. Swap Variables:</text>
                        <text x="450" y="418" fill="#e2e8f0" font-size="12" font-family="monospace">a, b = b, a</text>
                        <text x="450" y="436" fill="#94a3b8" font-size="11">Instant swap! No temp variable!</text>
                        
                        <text x="80" y="465" fill="#06b6d4" font-size="13" font-weight="bold">5. Function Returns:</text>
                        <text x="80" y="485" fill="#e2e8f0" font-size="12" font-family="monospace">x, y, z = get_coordinates()  # Returns tuple</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Common Unpacking Patterns</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Basic unpacking
point = (10, 20)
x, y = point         # x=10, y=20

# Multiple return values
def get_user():
    return "Alice", 25, "Engineer"  # Returns tuple

name, age, job = get_user()  # Unpack all

# Star operator - collect middle items
scores = (100, 95, 90, 85, 80)
first, *rest, last = scores
# first=100, rest=[95,90,85], last=80

# Ignore values with _
date = (2024, 2, 18)
year, _, day = date  # Ignore month
# year=2024, day=18

# Swap variables (Python magic!)
a, b = 5, 10
a, b = b, a  # Swap! a=10, b=5

# Nested unpacking
data = ((1, 2), (3, 4))
(a, b), (c, d) = data
# a=1, b=2, c=3, d=4

# Extended unpacking
*head, tail = (1, 2, 3, 4, 5)
# head=[1,2,3,4], tail=5</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# TUPLE PACKING & UNPACKING

print("=" * 65)
print("📦 PACKING & UNPACKING")
print("=" * 65)
print()

# Packing (automatic tuple creation)
print("PACKING:")
coords = 40.7128, -74.0060  # No parentheses!
print(f"  coords = 40.7128, -74.0060")
print(f"  Result: \${coords}")
print(f"  Type: \${type(coords)}")
print()

# Basic unpacking
print("BASIC UNPACKING:")
x, y = coords
print(f"  x, y = \${coords}")
print(f"  x = \${x}")
print(f"  y = \${y}")
print()

# Multiple assignment
print("MULTIPLE ASSIGNMENT:")
a, b, c = 10, 20, 30
print(f"  a, b, c = 10, 20, 30")
print(f"  a=\${a}, b=\${b}, c=\${c}")
print()

# Star operator
print("STAR OPERATOR (*rest):")
numbers = (1, 2, 3, 4, 5)
first, *middle, last = numbers
print(f"  first, *middle, last = \${numbers}")
print(f"  first = \${first}")
print(f"  middle = \${middle}")  # List!
print(f"  last = \${last}")
print()

# Ignore values
print("IGNORE VALUES (_):")
date = (2024, 2, 18)
year, _, day = date
print(f"  year, _, day = \${date}")
print(f"  year = \${year}, day = \${day}")
print()

# Variable swap
print("VARIABLE SWAP:")
a, b = 5, 10
print(f"  Before: a=\${a}, b=\${b}")
a, b = b, a  # Magic swap!
print(f"  After:  a=\${a}, b=\${b}")
print()

# Nested unpacking
print("NESTED UNPACKING:")
data = ((1, 2), (3, 4))
(a, b), (c, d) = data
print(f"  (a, b), (c, d) = \${data}")
print(f"  a=\${a}, b=\${b}, c=\${c}, d=\${d}")
print()

# Function returns
print("FUNCTION RETURNS:")
def get_location():
    return "New York", 40.7128, -74.0060

city, lat, lon = get_location()
print(f"  city, lat, lon = get_location()")
print(f"  City: \${city}")
print(f"  Coords: (\${lat}, \${lon})")`,
                explanation: `📦 <strong>Packing & Unpacking Mastered!</strong><br><br>

<strong>Packing:</strong><br>
<code>coords = 10, 20</code> → creates tuple<br><br>

<strong>Unpacking:</strong><br>
• <code>x, y = tuple</code> — basic<br>
• <code>first, *rest, last</code> — star operator<br>
• <code>x, _, z</code> — ignore values<br>
• <code>a, b = b, a</code> — swap!<br><br>

<strong>Sarah's Magic:</strong><br>
"Unpacking makes Python code SO elegant!" 🗺️`
            }
        },

        // ─── SECTION 4: NESTED TUPLES ────────────────────────────
        {
            id: "nested-tuples",
            title: "🎯 Nested Tuples & Immutability",
            content: `
                <h3>🎯 Nested Tuples & Understanding Immutability</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Tuples can contain other tuples! But what happens when a tuple contains
                    a mutable object like a list? Let's explore the nuances of immutability.
                </p>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Immutability Paradox – Tuple with Mutable Items</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# The tuple itself is immutable, but items inside might not be!

# ❌ Can't change tuple structure:
t = (1, 2, [3, 4])
t[0] = 10  # TypeError! Can't reassign

# ✅ BUT can modify mutable items inside:
t[2].append(5)  # Works! List is mutable
print(t)  # (1, 2, [3, 4, 5])

# The tuple still points to same list object,
# but the list's CONTENTS changed!

# This is why dict keys and set members must be:
# - Hashable (tuple is)
# - Fully immutable (tuple with mutable items is NOT)

# ✅ Hashable (can be dict key):
d = {(1, 2): "point"}  # OK!

# ❌ Not hashable (contains list):
# d = {(1, [2, 3]): "point"}  # TypeError!</pre>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Nested Tuples – Coordinates, Tables, Trees</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# 2D coordinates (tuple of tuples)
points = ((10, 20), (30, 40), (50, 60))
print(points[0])      # (10, 20)
print(points[0][0])   # 10

# Table data (rows as tuples)
employees = (
    ("Alice", 25, "Engineer"),
    ("Bob", 30, "Designer"),
    ("Carol", 28, "Manager")
)

for name, age, role in employees:
    print(f"\${name}: \${role}, \${age} years")

# 3D point
point_3d = (10, 20, 30)
x, y, z = point_3d

# RGB color palette
colors = (
    (255, 0, 0),    # Red
    (0, 255, 0),    # Green
    (0, 0, 255)     # Blue
)

# Nested unpacking
((r1, g1, b1), (r2, g2, b2)) = colors[:2]</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# NESTED TUPLES & IMMUTABILITY

print("=" * 65)
print("🎯 NESTED TUPLES")
print("=" * 65)
print()

# 2D points
print("2D POINTS:")
points = ((10, 20), (30, 40), (50, 60))
print(f"  Points: \${points}")
print(f"  First point: \${points[0]}")
print(f"  First X coordinate: \${points[0][0]}")
print()

# Table data
print("TABLE DATA (Employees):")
employees = (
    ("Alice", 25, "Engineer"),
    ("Bob", 30, "Designer"),
    ("Carol", 28, "Manager")
)

for name, age, role in employees:
    print(f"  \${name}: \${role}, age \${age}")
print()

# RGB colors
print("RGB COLOR PALETTE:")
colors = (
    (255, 0, 0),    # Red
    (0, 255, 0),    # Green
    (0, 0, 255)     # Blue
)

color_names = ["Red", "Green", "Blue"]
for i, (r, g, b) in enumerate(colors):
    print(f"  \${color_names[i]}: RGB(\${r}, \${g}, \${b})")
print()

# Immutability test
print("IMMUTABILITY WITH MUTABLE ITEMS:")
mixed = (1, 2, [3, 4])
print(f"  Original: \${mixed}")

try:
    mixed[0] = 10
except TypeError:
    print(f"  ❌ Can't change tuple item")

# BUT can modify list inside!
mixed[2].append(5)
print(f"  After list.append(5): \${mixed}")
print(f"  The tuple structure didn't change,")
print(f"  but the list inside did!")
print()

# Hashability
print("HASHABILITY:")
try:
    d = {(1, 2): "point"}
    print(f"  ✅ Tuple as dict key: \${d}")
except TypeError as e:
    print(f"  ❌ Error: \${e}")

try:
    d = {(1, [2, 3]): "point"}
except TypeError as e:
    print(f"  ❌ Tuple with list: Unhashable!")`,
                explanation: `🎯 <strong>Nested Tuples & Immutability!</strong><br><br>

<strong>Nested Tuples:</strong><br>
• Tuples can contain tuples<br>
• Access: <code>tuple[0][1]</code><br>
• Perfect for tables, coordinates<br><br>

<strong>Immutability Nuance:</strong><br>
• Tuple structure is immutable<br>
• BUT mutable items inside CAN change<br>
• Makes tuple unhashable if contains list<br><br>

<strong>Sarah's Rule:</strong><br>
"For dict keys, use tuples with only immutable items!" 🗺️`
            }
        },

        // ─── SECTION 5: USE CASES ────────────────────────────────
        {
            id: "use-cases",
            title: "💼 When to Use Tuples",
            content: `
                <h3>💼 When to Use Tuples vs Lists</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Knowing when to use tuples vs lists is crucial for writing Pythonic code.
                    Here's a complete decision guide!
                </p>

                <div class="tip-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Sarah's Golden Rule</h4>
                        <p style="font-size:16px;line-height:1.9;">
                            <strong>"If it shouldn't change, use a tuple. If it might change, use a list."</strong>
                        </p>
                        <p style="font-size:15px;margin-top:15px;line-height:1.8;">
                            <strong>Quick mental check:</strong><br>
                            • Multiple types of data? → Tuple (name, age, email)<br>
                            • Same type of data? → List [1, 2, 3, 4, 5]<br>
                            • Fixed structure? → Tuple (x, y, z)<br>
                            • Growing/shrinking? → List (add/remove items)<br>
                            • Need as dict key? → Tuple {(x,y): value}<br>
                            • Need to sort? → List [3,1,2].sort()
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# WHEN TO USE TUPLES VS LISTS

print("=" * 65)
print("💼 TUPLE VS LIST USE CASES")
print("=" * 65)
print()

# TUPLES - Fixed, heterogeneous data
print("✅ TUPLES (Fixed Data):")
location = (40.7128, -74.0060)
rgb_red = (255, 0, 0)
employee = ("Alice", 25, "Engineer")

print(f"  Location: \${location}")
print(f"  RGB Red: \${rgb_red}")
print(f"  Employee: \${employee}")
print()

# LISTS - Dynamic, homogeneous data
print("✅ LISTS (Changing Data):")
cart = ["pizza", "soda"]
scores = [85, 92, 78]
tasks = ["code", "test", "deploy"]

cart.append("salad")
scores.sort()
tasks.remove("test")

print(f"  Cart: \${cart}")
print(f"  Sorted scores: \${scores}")
print(f"  Remaining tasks: \${tasks}")
print()

# Tuple as dict key
print("TUPLE AS DICT KEY:")
coordinates_data = {
    (40.7128, -74.0060): "New York",
    (51.5074, -0.1278): "London",
    (35.6762, 139.6503): "Tokyo"
}

nyc_coords = (40.7128, -74.0060)
print(f"  City at \${nyc_coords}: \${coordinates_data[nyc_coords]}")
print()

# Multiple return values
print("TUPLE FOR FUNCTION RETURNS:")
def get_user_info():
    return "Alice", 25, "alice@email.com"  # Tuple

name, age, email = get_user_info()
print(f"  Name: \${name}")
print(f"  Age: \${age}")
print(f"  Email: \${email}")
print()

# Performance comparison
print("PERFORMANCE:")
import sys
t = (1, 2, 3, 4, 5)
l = [1, 2, 3, 4, 5]
print(f"  Tuple size: \${sys.getsizeof(t)} bytes")
print(f"  List size: \${sys.getsizeof(l)} bytes")
print(f"  Tuples use less memory!")`,
                explanation: `💼 <strong>Tuple vs List Decision Guide!</strong><br><br>

<strong>Use Tuples For:</strong><br>
• Fixed data (coords, dates, colors)<br>
• Function returns<br>
• Dict keys<br>
• Performance<br><br>

<strong>Use Lists For:</strong><br>
• Data that changes<br>
• Need append/remove/sort<br>
• Variable length<br><br>

<strong>Sarah's Rule:</strong><br>
"Immutable = Tuple, Mutable = List" 🗺️`
            }
        },

        // ─── SECTION 6: BEST PRACTICES ───────────────────────────
        {
            id: "best-practices",
            title: "🎯 Best Practices & Common Pitfalls",
            content: `
                <h3>🎯 Tuple Best Practices</h3>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common Tuple Mistakes</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# 1. Forgetting comma for single-item tuple
t = (42)    # ❌ Not a tuple! Just an int
t = (42,)   # ✅ Tuple with one item

# 2. Trying to modify tuple
t = (1, 2, 3)
t[0] = 10   # ❌ TypeError!

# 3. Unpacking count mismatch
t = (1, 2, 3)
a, b = t    # ❌ ValueError: too many values to unpack

# 4. Using list when tuple is better
def get_coords():
    return [40.7, -74.0]  # ❌ Should be tuple!

# 5. Tuple with mutable items as dict key
d = {(1, [2, 3]): "value"}  # ❌ TypeError: unhashable</pre>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">✅</div>
                    <div class="box-content">
                        <h4>Best Practices</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# 1. Use tuples for fixed data
location = (40.7128, -74.0060)  # ✅ Won't change

# 2. Return multiple values as tuple
def divide(a, b):
    return a // b, a % b  # ✅ (quotient, remainder)

# 3. Use named tuples for clarity
from collections import namedtuple
Point = namedtuple('Point', ['x', 'y'])
p = Point(10, 20)
print(p.x, p.y)  # More readable than p[0], p[1]

# 4. Unpack for readability
name, age, email = get_user()  # ✅ Clear
user = get_user()              # ❌ Less clear

# 5. Use tuples as dict keys
cache = {}
key = (x, y, z)
cache[key] = result  # ✅ Perfect!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# TUPLE BEST PRACTICES

print("=" * 65)
print("🎯 BEST PRACTICES")
print("=" * 65)
print()

# Single-item tuple
print("SINGLE-ITEM TUPLE:")
wrong = (42)
correct = (42,)
print(f"  (42) type: \${type(wrong)}")    # int!
print(f"  (42,) type: \${type(correct)}")  # tuple
print()

# Named tuples for clarity
from collections import namedtuple

Point = namedtuple('Point', ['x', 'y'])
Employee = namedtuple('Employee', ['name', 'age', 'role'])

p = Point(10, 20)
emp = Employee("Alice", 25, "Engineer")

print("NAMED TUPLES:")
print(f"  Point: \${p}")
print(f"  Access: p.x = \${p.x}, p.y = \${p.y}")
print(f"  Employee: \${emp.name}, \${emp.age}, \${emp.role}")
print()

# Multiple returns
def get_stats(numbers):
    return min(numbers), max(numbers), sum(numbers) / len(numbers)

data = [10, 20, 30, 40, 50]
minimum, maximum, average = get_stats(data)

print("FUNCTION RETURNS:")
print(f"  Data: \${data}")
print(f"  Min: \${minimum}, Max: \${maximum}, Avg: \${average:.1f}")
print()

# Tuple as cache key
print("TUPLE AS CACHE KEY:")
cache = {}

def expensive_calculation(x, y, z):
    key = (x, y, z)
    if key in cache:
        return cache[key]
    result = x * y + z  # Simulate expensive calc
    cache[key] = result
    return result

print(f"  First call: \${expensive_calculation(2, 3, 4)}")
print(f"  Second call (cached): \${expensive_calculation(2, 3, 4)}")
print(f"  Cache: \${cache}")`,
                explanation: `🎯 <strong>Best Practices Complete!</strong><br><br>

<strong>Remember:</strong><br>
• Single item: <code>(42,)</code> not <code>(42)</code><br>
• Use named tuples for clarity<br>
• Return tuples from functions<br>
• Unpack for readability<br>
• Tuples as dict keys<br><br>

<strong>Sarah's Wisdom:</strong><br>
"Tuples make code safer and faster!" 🗺️`
            }
        }

    ], // end sections

    practiceExercises: [
        {
            id: "ex1", difficulty: "Easy",
            title: "Exercise 1: Create Tuples",
            description: "Create tuples in different ways",
            starterCode: `# Create tuples: with (), without (), single item, empty
# Your code here
`,
            solution: `# Different ways to create tuples
coords = (10, 20)              # With parentheses
rgb = 255, 128, 0              # Without parentheses
single = (42,)                 # Single item (comma!)
empty = ()                     # Empty tuple

print(f"Coords: \${coords}")
print(f"RGB: \${rgb}")
print(f"Single: \${single}")
print(f"Empty: \${empty}")

# Verify types
print(f"\\ncoords type: \${type(coords)}")
print(f"single type: \${type(single)}")`,
            explanation: "Tuples created with () or just commas. Single item needs comma!"
        },
        {
            id: "ex2", difficulty: "Easy",
            title: "Exercise 2: Accessing Items",
            description: "Access tuple items with indexing",
            starterCode: `# Access first, last, and slice from tuple
point = (10, 20, 30, 40, 50)
# Your code here
`,
            solution: `point = (10, 20, 30, 40, 50)

first = point[0]
last = point[-1]
middle = point[1:4]

print(f"Point: \${point}")
print(f"First: \${first}")
print(f"Last: \${last}")
print(f"Middle [1:4]: \${middle}")`,
            explanation: "Tuples use same indexing as lists: [0], [-1], [start:end]"
        },
        {
            id: "ex3", difficulty: "Easy",
            title: "Exercise 3: Tuple Methods",
            description: "Use .count() and .index()",
            starterCode: `# Use .count() and .index() on tuple
numbers = (1, 2, 2, 3, 2, 4, 5)
# Your code here
`,
            solution: `numbers = (1, 2, 2, 3, 2, 4, 5)

# count() - how many times value appears
count_2 = numbers.count(2)
count_5 = numbers.count(5)

# index() - first occurrence
index_3 = numbers.index(3)
index_4 = numbers.index(4)

print(f"Numbers: \${numbers}")
print(f"Count of 2: \${count_2}")
print(f"Count of 5: \${count_5}")
print(f"Index of 3: \${index_3}")
print(f"Index of 4: \${index_4}")`,
            explanation: ".count() counts occurrences, .index() finds first position"
        },
        {
            id: "ex4", difficulty: "Easy",
            title: "Exercise 4: Concatenation",
            description: "Combine tuples with +",
            starterCode: `# Concatenate two tuples
t1 = (1, 2, 3)
t2 = (4, 5, 6)
# Your code here
`,
            solution: `t1 = (1, 2, 3)
t2 = (4, 5, 6)

combined = t1 + t2
triple = t1 * 3

print(f"t1: \${t1}")
print(f"t2: \${t2}")
print(f"Combined: \${combined}")
print(f"Triple t1: \${triple}")`,
            explanation: "+ concatenates tuples, * repeats them"
        },
        {
            id: "ex5", difficulty: "Easy",
            title: "Exercise 5: Basic Unpacking",
            description: "Unpack tuple into variables",
            starterCode: `# Unpack tuple into x, y, z
point = (10, 20, 30)
# Your code here
`,
            solution: `point = (10, 20, 30)

x, y, z = point

print(f"Point: \${point}")
print(f"x = \${x}")
print(f"y = \${y}")
print(f"z = \${z}")

# Can also use in one line
a, b, c = 100, 200, 300
print(f"\\na = \${a}, b = \${b}, c = \${c}")`,
            explanation: "Unpacking assigns each tuple item to a variable"
        },
        {
            id: "ex6", difficulty: "Medium",
            title: "Exercise 6: Star Unpacking",
            description: "Use * to collect remaining items",
            starterCode: `# Unpack first, last, and collect middle
numbers = (1, 2, 3, 4, 5, 6, 7, 8, 9, 10)
# first, *middle, last = ...
`,
            solution: `numbers = (1, 2, 3, 4, 5, 6, 7, 8, 9, 10)

# Star operator collects remaining items
first, *middle, last = numbers

print(f"Numbers: \${numbers}")
print(f"First: \${first}")
print(f"Middle: \${middle}")  # List!
print(f"Last: \${last}")

# Can also use at start or middle
*head, tail = numbers
print(f"\\nHead: \${head}")
print(f"Tail: \${tail}")`,
            explanation: "*variable collects remaining items as a list"
        },
        {
            id: "ex7", difficulty: "Medium",
            title: "Exercise 7: Variable Swap",
            description: "Swap two variables using tuple unpacking",
            starterCode: `# Swap a and b without temp variable
a = 100
b = 200
# Your code here
`,
            solution: `a = 100
b = 200

print(f"Before: a = \${a}, b = \${b}")

# Python magic swap!
a, b = b, a

print(f"After:  a = \${a}, b = \${b}")

# Works with any number of variables
x, y, z = 1, 2, 3
print(f"\\nBefore: x=\${x}, y=\${y}, z=\${z}")
x, y, z = z, x, y  # Rotate
print(f"After:  x=\${x}, y=\${y}, z=\${z}")`,
            explanation: "a, b = b, a swaps without temp variable!"
        },
        {
            id: "ex8", difficulty: "Medium",
            title: "Exercise 8: Nested Tuples",
            description: "Create and access nested tuples",
            starterCode: `# Create a tuple of 3 coordinate points
# Access the y coordinate of the second point
`,
            solution: `# Tuple of points (nested tuples)
points = ((10, 20), (30, 40), (50, 60))

print(f"All points: \${points}")
print(f"First point: \${points[0]}")
print(f"Second point: \${points[1]}")
print(f"Second point Y: \${points[1][1]}")

# Unpack nested tuples
(x1, y1), (x2, y2), (x3, y3) = points
print(f"\\nPoints unpacked:")
print(f"Point 1: (\${x1}, \${y1})")
print(f"Point 2: (\${x2}, \${y2})")
print(f"Point 3: (\${x3}, \${y3})")`,
            explanation: "Nested tuples accessed with multiple indices [0][1]"
        },
        {
            id: "ex9", difficulty: "Medium",
            title: "Exercise 9: Tuple as Dict Key",
            description: "Use tuples as dictionary keys",
            starterCode: `# Create dict with (x, y) coordinates as keys
# Store city names as values
`,
            solution: `# Coordinates as dict keys
cities = {
    (40.7128, -74.0060): "New York",
    (51.5074, -0.1278): "London",
    (35.6762, 139.6503): "Tokyo",
    (48.8566, 2.3522): "Paris"
}

# Access by coordinate
nyc = (40.7128, -74.0060)
print(f"City at \${nyc}: \${cities[nyc]}")

# Iterate through dict
print("\\nAll cities:")
for coords, name in cities.items():
    lat, lon = coords
    print(f"  \${name}: (\${lat}, \${lon})")`,
            explanation: "Tuples are hashable, perfect for dict keys!"
        },
        {
            id: "ex10", difficulty: "Medium",
            title: "Exercise 10: Multiple Returns",
            description: "Function returning multiple values",
            starterCode: `# Write function that returns min, max, and average
def get_stats(numbers):
    # Return tuple of (min, max, avg)
    pass
`,
            solution: `def get_stats(numbers):
    minimum = min(numbers)
    maximum = max(numbers)
    average = sum(numbers) / len(numbers)
    return minimum, maximum, average  # Returns tuple

# Test
data = [10, 20, 30, 40, 50]
min_val, max_val, avg_val = get_stats(data)

print(f"Data: \${data}")
print(f"Min: \${min_val}")
print(f"Max: \${max_val}")
print(f"Average: \${avg_val:.1f}")

# Can also get as tuple
stats = get_stats(data)
print(f"\\nAll stats: \${stats}")`,
            explanation: "Functions can return multiple values as a tuple"
        },
        {
            id: "ex11", difficulty: "Hard",
            title: "Exercise 11: RGB Color System",
            description: "Build a color palette with tuples",
            starterCode: `# Create color palette dictionary
# Keys: color names, Values: RGB tuples
# Add functions to blend colors
`,
            solution: `# Color palette
palette = {
    "red": (255, 0, 0),
    "green": (0, 255, 0),
    "blue": (0, 0, 255),
    "yellow": (255, 255, 0),
    "purple": (128, 0, 128)
}

def blend_colors(color1, color2):
    """Average two RGB tuples"""
    r1, g1, b1 = color1
    r2, g2, b2 = color2
    return ((r1 + r2) // 2, (g1 + g2) // 2, (b1 + b2) // 2)

# Test
red = palette["red"]
blue = palette["blue"]
purple = blend_colors(red, blue)

print(f"Red: RGB\${red}")
print(f"Blue: RGB\${blue}")
print(f"Blended: RGB\${purple}")

# Make lighter
def lighten(color, amount=50):
    r, g, b = color
    return (min(255, r+amount), min(255, g+amount), min(255, b+amount))

print(f"\\nOriginal blue: \${blue}")
print(f"Lighter blue: \${lighten(blue)}")`,
            explanation: "Tuples perfect for RGB values - won't change accidentally!"
        },
        {
            id: "ex12", difficulty: "Hard",
            title: "Exercise 12: Named Tuples",
            description: "Use namedtuple for clarity",
            starterCode: `# Create Point and Employee named tuples
from collections import namedtuple
# Your code here
`,
            solution: `from collections import namedtuple

# Define named tuples
Point = namedtuple('Point', ['x', 'y'])
Employee = namedtuple('Employee', ['name', 'age', 'role', 'salary'])

# Create instances
p1 = Point(10, 20)
p2 = Point(x=30, y=40)

emp1 = Employee("Alice", 25, "Engineer", 80000)
emp2 = Employee("Bob", 30, "Designer", 75000)

# Access by name (clearer!)
print(f"Point 1: (\${p1.x}, \${p1.y})")
print(f"Point 2: (\${p2.x}, \${p2.y})")

print(f"\\n\${emp1.name}: \${emp1.role}, age \${emp1.age}")
print(f"  Salary: $\${emp1.salary:,}")

# Still works like tuple
print(f"\\nEmployee as tuple: \${emp1}")
name, age, role, salary = emp2
print(f"Unpacked: \${name}, \${age}, \${role}")`,
            explanation: "Named tuples combine tuple immutability with attribute access!"
        },
        {
            id: "ex13", difficulty: "Hard",
            title: "Exercise 13: Immutability Test",
            description: "Understand tuple immutability nuances",
            starterCode: `# Test what can and can't be changed in tuples
# Include tuple with mutable items
`,
            solution: `# Pure immutable tuple
t1 = (1, 2, 3)
print(f"Pure tuple: \${t1}")

try:
    t1[0] = 10
    print("  Modified!")
except TypeError as e:
    print(f"  ❌ Can't modify: \${e}")

# Tuple with mutable item (list)
t2 = (1, 2, [3, 4])
print(f"\\nTuple with list: \${t2}")

try:
    t2[0] = 10
except TypeError:
    print("  ❌ Can't change tuple structure")

# BUT can modify the list inside!
t2[2].append(5)
print(f"  After list.append(5): \${t2}")
print("  ✅ List inside tuple can change!")

# This makes it unhashable
print("\\nHashability test:")
try:
    d = {(1, 2): "value"}
    print("  ✅ Pure tuple as key: OK")
except TypeError:
    print("  ❌ Failed")

try:
    d = {(1, [2, 3]): "value"}
    print("  Tuple with list as key: OK")
except TypeError as e:
    print(f"  ❌ Unhashable: \${e}")`,
            explanation: "Tuple structure is immutable, but mutable items inside can change!"
        },
        {
            id: "ex14", difficulty: "Hard",
            title: "Exercise 14: Coordinate System",
            description: "Build a distance calculator",
            starterCode: `# Calculate distance between two 2D points (tuples)
import math
# Create points and calculate distance
`,
            solution: `import math

def distance_2d(point1, point2):
    """Calculate Euclidean distance between two 2D points"""
    x1, y1 = point1
    x2, y2 = point2
    return math.sqrt((x2 - x1)**2 + (y2 - y1)**2)

def midpoint_2d(point1, point2):
    """Find midpoint between two points"""
    x1, y1 = point1
    x2, y2 = point2
    return ((x1 + x2) / 2, (y1 + y2) / 2)

# Test
p1 = (0, 0)
p2 = (3, 4)

dist = distance_2d(p1, p2)
mid = midpoint_2d(p1, p2)

print(f"Point 1: \${p1}")
print(f"Point 2: \${p2}")
print(f"Distance: \${dist:.2f}")
print(f"Midpoint: \${mid}")

# Multiple points
points = ((0, 0), (1, 1), (2, 2), (3, 3))
print(f"\\nPoints: \${points}")

for i in range(len(points) - 1):
    d = distance_2d(points[i], points[i+1])
    print(f"  Distance \${i}→\${i+1}: \${d:.2f}")`,
            explanation: "Tuples perfect for mathematical coordinates!"
        },
        {
            id: "ex15", difficulty: "Hard",
            title: "Exercise 15: Data Pipeline",
            description: "Transform data through pipeline returning tuples",
            starterCode: `# Create data pipeline where each function returns tuple
# Process user data: validate → transform → analyze
`,
            solution: `def validate_user(name, age, email):
    """Validate and return (is_valid, errors)"""
    errors = []
    if len(name) < 2:
        errors.append("Name too short")
    if age < 18:
        errors.append("Must be 18+")
    if "@" not in email:
        errors.append("Invalid email")
    
    return len(errors) == 0, tuple(errors)

def transform_user(name, age, email):
    """Transform and return (name, age, email, role)"""
    name = name.title()
    role = "Admin" if age >= 30 else "User"
    return name, age, email, role

def analyze_user(user_tuple):
    """Analyze and return (tier, status)"""
    name, age, email, role = user_tuple
    tier = "Gold" if age >= 40 else "Silver" if age >= 25 else "Bronze"
    status = "Active"
    return tier, status

# Pipeline
raw_data = ("alice smith", 28, "alice@email.com")
print(f"Raw: \${raw_data}")

# Step 1: Validate
is_valid, errors = validate_user(*raw_data)
if not is_valid:
    print(f"Errors: \${errors}")
else:
    print("✅ Valid")
    
    # Step 2: Transform
    user = transform_user(*raw_data)
    print(f"Transformed: \${user}")
    
    # Step 3: Analyze
    tier, status = analyze_user(user)
    print(f"Analysis: Tier=\${tier}, Status=\${status}")`,
            explanation: "Pipelines use tuples to pass multiple values between stages!"
        },
        {
            id: "ex16", difficulty: "Hard",
            title: "Exercise 16: Tuple Sorting",
            description: "Sort list of tuples",
            starterCode: `# Sort employees by different criteria
employees = [("Alice", 25, 80000), ("Bob", 30, 75000), ("Carol", 28, 90000)]
`,
            solution: `employees = [
    ("Alice", 25, 80000),
    ("Bob", 30, 75000),
    ("Carol", 28, 90000)
]

print("Original:")
for name, age, salary in employees:
    print(f"  \${name}: age \${age}, $\${salary:,}")

# Sort by age (index 1)
by_age = sorted(employees, key=lambda x: x[1])
print("\\nSorted by age:")
for emp in by_age:
    print(f"  \${emp}")

# Sort by salary (index 2), descending
by_salary = sorted(employees, key=lambda x: x[2], reverse=True)
print("\\nSorted by salary (high to low):")
for name, age, salary in by_salary:
    print(f"  \${name}: $\${salary:,}")

# Sort by name (index 0)
by_name = sorted(employees)
print("\\nSorted by name:")
for emp in by_name:
    print(f"  \${emp}")

# Multi-criteria: age then salary
by_multi = sorted(employees, key=lambda x: (x[1], -x[2]))
print("\\nSorted by age, then salary desc:")
for emp in by_multi:
    print(f"  \${emp}")`,
            explanation: "Tuples sort by first element, then second, etc. Use key for custom sorting!"
        },
        {
            id: "ex17", difficulty: "Hard",
            title: "Exercise 17: Database Records",
            description: "Simulate database rows with tuples",
            starterCode: `# Create database-like structure with tuples
# Implement queries
`,
            solution: `# Database table (list of tuples)
users = [
    (1, "Alice", "alice@email.com", 25, "Engineer"),
    (2, "Bob", "bob@email.com", 30, "Designer"),
    (3, "Carol", "carol@email.com", 28, "Manager"),
    (4, "Dave", "dave@email.com", 35, "Engineer"),
    (5, "Eve", "eve@email.com", 22, "Designer")
]

# Column indices
ID, NAME, EMAIL, AGE, ROLE = 0, 1, 2, 3, 4

# Query 1: Find by role
def find_by_role(db, role):
    return [user for user in db if user[ROLE] == role]

engineers = find_by_role(users, "Engineer")
print("Engineers:")
for user in engineers:
    print(f"  \${user[NAME]}, age \${user[AGE]}")

# Query 2: Find by age range
def find_by_age_range(db, min_age, max_age):
    return [user for user in db if min_age <= user[AGE] <= max_age]

young = find_by_age_range(users, 20, 27)
print("\\nAge 20-27:")
for user in young:
    print(f"  \${user[NAME]}: \${user[AGE]}")

# Query 3: Get specific columns
def select_columns(db, *col_indices):
    return [tuple(user[i] for i in col_indices) for user in db]

name_age = select_columns(users, NAME, AGE)
print("\\nName and Age:")
for name, age in name_age:
    print(f"  \${name}: \${age}")

# Aggregate: Average age
avg_age = sum(user[AGE] for user in users) / len(users)
print(f"\\nAverage age: \${avg_age:.1f}")`,
            explanation: "Tuples represent immutable database records perfectly!"
        },
        {
            id: "ex18", difficulty: "Hard",
            title: "Exercise 18: Tuple Caching",
            description: "Implement memoization with tuple keys",
            starterCode: `# Create cache using tuples as keys
# Implement Fibonacci with memoization
`,
            solution: `def fibonacci_memo():
    """Fibonacci with memoization using tuple cache"""
    cache = {}
    
    def fib(n):
        # Use (n,) as cache key
        key = (n,)
        
        if key in cache:
            return cache[key]
        
        if n <= 1:
            result = n
        else:
            result = fib(n-1) + fib(n-2)
        
        cache[key] = result
        return result
    
    return fib, cache

# Test
fib, cache = fibonacci_memo()

print("Fibonacci sequence:")
for i in range(10):
    print(f"  fib(\${i}) = \${fib(i)}")

print(f"\\nCache size: \${len(cache)}")
print(f"Cache keys: \${list(cache.keys())[:5]}...")

# Multi-parameter memoization
def distance_cache():
    cache = {}
    
    def dist(p1, p2):
        # Tuple of tuples as key!
        key = (p1, p2)
        
        if key in cache:
            return cache[key]
        
        x1, y1 = p1
        x2, y2 = p2
        result = ((x2-x1)**2 + (y2-y1)**2)**0.5
        
        cache[key] = result
        return result
    
    return dist, cache

calc_dist, dist_cache = distance_cache()

p1 = (0, 0)
p2 = (3, 4)
print(f"\\nDistance \${p1} to \${p2}: \${calc_dist(p1, p2):.2f}")
print(f"Cache: \${dist_cache}")`,
            explanation: "Tuples as cache keys enable efficient memoization!"
        },
        {
            id: "ex19", difficulty: "Hard",
            title: "Exercise 19: Complete Mapping System",
            description: "Build Sarah's complete coordinate system",
            starterCode: `# Build complete mapping system with:
# - Location storage (tuples)
# - Distance calculation
# - Route planning
`,
            solution: `import math
from collections import namedtuple

# Named tuple for clarity
Location = namedtuple('Location', ['name', 'coords', 'category'])

# Database of locations
locations = [
    Location("Empire State Building", (40.7484, -73.9857), "landmark"),
    Location("Central Park", (40.7829, -73.9654), "park"),
    Location("Times Square", (40.7580, -73.9855), "landmark"),
    Location("Brooklyn Bridge", (40.7061, -73.9969), "landmark"),
    Location("Statue of Liberty", (40.6892, -74.0445), "landmark")
]

def distance(coord1, coord2):
    """Calculate distance between coordinates"""
    lat1, lon1 = coord1
    lat2, lon2 = coord2
    # Simple Euclidean (not accurate for Earth, but simple)
    return math.sqrt((lat2 - lat1)**2 + (lon2 - lon1)**2)

def find_nearest(current_pos, pois, n=3):
    """Find n nearest points of interest"""
    distances = [
        (poi, distance(current_pos, poi.coords))
        for poi in pois
    ]
    distances.sort(key=lambda x: x[1])
    return distances[:n]

def plan_route(start, end, waypoints):
    """Plan route through waypoints"""
    route = [start] + waypoints + [end]
    total_dist = 0
    
    for i in range(len(route) - 1):
        d = distance(route[i], route[i+1])
        total_dist += d
    
    return route, total_dist

# Example usage
print("=" * 60)
print("🗺️ SARAH'S MAPPING SYSTEM")
print("=" * 60)
print()

# Find nearest landmarks
current = (40.7580, -73.9855)  # Times Square
nearest = find_nearest(current, locations, 3)

print(f"Nearest to \${current}:")
for loc, dist in nearest:
    print(f"  \${loc.name}: \${dist:.4f}° away")
print()

# Plan route
start = locations[0].coords  # Empire State
end = locations[4].coords    # Statue of Liberty
waypoints = [locations[1].coords, locations[2].coords]

route, total = plan_route(start, end, waypoints)
print("Route:")
for i, coords in enumerate(route):
    print(f"  Stop \${i+1}: \${coords}")
print(f"Total distance: \${total:.4f}°")
print()

# Filter by category
landmarks = [loc for loc in locations if loc.category == "landmark"]
print(f"Landmarks: \${[loc.name for loc in landmarks]}")`,
            explanation: "Complete system using tuples for coordinates, named tuples for locations!"
        },
        {
            id: "ex20", difficulty: "Hard",
            title: "Exercise 20: Advanced Tuple Techniques",
            description: "Combine all tuple concepts",
            starterCode: `# Create a comprehensive tuple-based system
# Use packing, unpacking, nested tuples, dict keys
`,
            solution: `from collections import namedtuple

# Complex data system using tuples
Student = namedtuple('Student', ['name', 'scores', 'metadata'])

# Create students with nested tuples
students = [
    Student("Alice", (95, 87, 92), ("Engineering", 2024)),
    Student("Bob", (88, 91, 85), ("Design", 2024)),
    Student("Carol", (92, 95, 89), ("Engineering", 2023))
]

# Analysis functions
def calculate_gpa(scores):
    return sum(scores) / len(scores)

def analyze_students(students):
    results = {}
    
    for student in students:
        # Unpack nested data
        name = student.name
        scores = student.scores
        major, year = student.metadata
        
        # Calculate metrics
        gpa = calculate_gpa(scores)
        grade = "A" if gpa >= 90 else "B" if gpa >= 80 else "C"
        
        # Use tuple as dict key (year, major)
        key = (year, major)
        if key not in results:
            results[key] = []
        
        # Store as tuple
        results[key].append((name, gpa, grade))
    
    return results

# Run analysis
analysis = analyze_students(students)

print("STUDENT ANALYSIS BY COHORT:")
for (year, major), student_list in sorted(analysis.items()):
    print(f"\\n\${year} - \${major}:")
    for name, gpa, grade in sorted(student_list, key=lambda x: x[1], reverse=True):
        print(f"  \${name}: GPA \${gpa:.2f} (Grade: \${grade})")

# Advanced: Find top performers
all_students = []
for cohort_students in analysis.values():
    all_students.extend(cohort_students)

top_3 = sorted(all_students, key=lambda x: x[1], reverse=True)[:3]
print("\\nTOP 3 STUDENTS:")
for rank, (name, gpa, grade) in enumerate(top_3, 1):
    print(f"  \${rank}. \${name}: \${gpa:.2f}")`,
            explanation: "Advanced: named tuples, nested tuples, tuple dict keys, unpacking - all combined!"
        }
    ],

    summary: `
        <h3>🎉 Congratulations! You've Mastered Python Tuples!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4>What You've Learned</h4>
                <p style="font-size:15px;line-height:1.8;">
                    <strong>1. Tuple Basics:</strong> Creation, immutability, syntax<br>
                    <strong>2. Operations:</strong> Indexing, slicing, count, index<br>
                    <strong>3. Packing/Unpacking:</strong> *, swap, multiple returns<br>
                    <strong>4. Nested Tuples:</strong> Coordinates, tables, trees<br>
                    <strong>5. Use Cases:</strong> When tuple vs list<br>
                    <strong>6. Best Practices:</strong> Dict keys, named tuples, immutability
                </p>
            </div>
        </div>

        <div class="tip-box">
            <div class="box-icon">🗺️</div>
            <div class="box-content">
                <h4>Sarah's Final Wisdom</h4>
                <p style="font-size:16px;line-height:1.9;">
                    "Tuples are the unsung heroes of Python! They protect your data,
                    speed up your code, and enable elegant patterns like unpacking and
                    multiple returns. Use them whenever data shouldn't change!"
                </p>
                <p style="font-size:15px;margin-top:15px;">
                    <strong>Remember:</strong><br>
                    • Immutable = Safe from bugs<br>
                    • Faster & more memory-efficient than lists<br>
                    • Perfect for coordinates, colors, dates<br>
                    • Hashable (can be dict keys)<br>
                    • Packing/unpacking is Python magic!
                </p>
            </div>
        </div>

        <div class="visual-container">
            <h4>🚀 Next Steps</h4>
            <p style="font-size:16px;line-height:1.9;">
                Now that you've mastered tuples, you're ready for:<br><br>
                <strong>• While Loops</strong> — Repeat code while a condition is True<br>
                <strong>• For Loops</strong> — Iterate over sequences<br>
                <strong>• Functions</strong> — Reusable code blocks<br>
                <strong>• Classes</strong> — Object-oriented programming
            </p>
        </div>
    `
};