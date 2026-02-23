// 📖📖📖 PYTHON DICTIONARIES – ULTIMATE COMPREHENSIVE GUIDE 📖📖📖
// The most detailed, beginner-friendly guide to Python Dictionaries!
// Featuring: Priya's Restaurant App, 6 Sections, SVG Diagrams, 20 Exercises!

var dictionaries = {
    title: "Python Dictionaries – Complete Mastery",
    description: "Master Python Dictionaries with Priya's Restaurant App!",
    breadcrumb: ["Data Structures", "Dictionaries"],

    sections: [

        // ─── SECTION 1: INTRO ─────────────────────────────────────
        {
            id: "dicts-story-intro",
            title: "🍕 Priya's Restaurant App – Introduction to Dicts",
            content: `
                <h3>🍕 Priya's Restaurant App – Why We Need Dictionaries!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🍕</div>
                        <h4 class="beginner-tip-title">Meet Priya – Building a Restaurant App in Python!</h4>
                    </div>
                    <p style="font-size:18px;line-height:1.9;color:var(--text-primary);">
                        Priya is a 21-year-old developer building a restaurant management app.
                        She needs to look up menu items by name, store order details, and manage
                        customer profiles — all tasks that demand <strong>key-value storage</strong>!
                    </p>
                    <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# ❌ Priya's first attempt with lists:
item_names   = ["Margherita", "Pepperoni", "BBQ Chicken"]
item_prices  = [8.99, 10.99, 12.99]
item_in_stock = [True, True, False]
# To find Pepperoni's price: find index first, then look up!
# This is fragile and slow for large menus!</pre>
                    <p style="font-size:17px;line-height:1.9;color:var(--text-primary);margin-top:10px;">
                        <strong>The solution: Python Dictionaries!</strong>
                        Store data as key:value pairs — look up anything by name, instantly!
                    </p>
                    <ul style="margin-left:20px;font-size:16px;line-height:1.8;color:var(--text-primary);margin-top:10px;">
                        <li>🔑 <strong>Key-Value pairs</strong> — like a real dictionary: word → definition</li>
                        <li>⚡ <strong>O(1) lookup</strong> — get any value by key, instantly</li>
                        <li>📋 <strong>Ordered</strong> — maintains insertion order (Python 3.7+)</li>
                        <li>🔄 <strong>Mutable</strong> — add, update, delete entries freely</li>
                        <li>🚫 <strong>Unique keys</strong> — each key appears exactly once</li>
                    </ul>
                </div>

                <div class="visual-container">
                    <h4>🍕 Dictionary Anatomy – Key-Value Pairs</h4>
                    <svg viewBox="0 0 900 500" style="max-width:100%;height:auto;">
                        <rect width="900" height="500" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">Python Dictionary – Complete Anatomy</text>

                        <!-- Dict box -->
                        <rect x="50" y="60" width="800" height="280" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="450" y="88" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">
                            menu = {"Margherita": 8.99, "Pepperoni": 10.99, "BBQ Chicken": 12.99}
                        </text>

                        <!-- Row 1 -->
                        <rect x="80" y="106" width="360" height="50" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="260" y="138" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">"Margherita"</text>
                        <text x="460" y="138" text-anchor="middle" fill="#94a3b8" font-size="18">→</text>
                        <rect x="480" y="106" width="340" height="50" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="650" y="138" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">8.99</text>

                        <!-- Row 2 -->
                        <rect x="80" y="168" width="360" height="50" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="260" y="200" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">"Pepperoni"</text>
                        <text x="460" y="200" text-anchor="middle" fill="#94a3b8" font-size="18">→</text>
                        <rect x="480" y="168" width="340" height="50" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="650" y="200" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">10.99</text>

                        <!-- Row 3 -->
                        <rect x="80" y="230" width="360" height="50" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="260" y="262" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">"BBQ Chicken"</text>
                        <text x="460" y="262" text-anchor="middle" fill="#94a3b8" font-size="18">→</text>
                        <rect x="480" y="230" width="340" height="50" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="650" y="262" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">12.99</text>

                        <!-- Labels -->
                        <text x="260" y="298" text-anchor="middle" fill="#f59e0b" font-size="14">KEYS (must be unique, hashable)</text>
                        <text x="650" y="298" text-anchor="middle" fill="#10b981" font-size="14">VALUES (any type!)</text>

                        <!-- Features -->
                        <rect x="50" y="360" width="800" height="120" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="388" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">Key Properties of Python Dictionaries</text>
                        <text x="100" y="415" fill="#10b981" font-size="14">✅ Ordered (Python 3.7+)</text>
                        <text x="300" y="415" fill="#3b82f6" font-size="14">✅ Mutable (add/remove)</text>
                        <text x="530" y="415" fill="#f59e0b" font-size="14">✅ O(1) key lookup</text>
                        <text x="730" y="415" fill="#ec4899" font-size="14">✅ Unique keys</text>
                        <text x="100" y="448" fill="#94a3b8" font-size="13">Keys: str, int, tuple, bool</text>
                        <text x="400" y="448" fill="#94a3b8" font-size="13">Values: anything — even lists, dicts, functions!</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# PRIYA'S RESTAURANT – DICTIONARIES INTRODUCTION

print("=" * 65)
print("🍕 PRIYA'S RESTAURANT – PYTHON DICTIONARIES INTRO")
print("=" * 65)
print()

# The Dictionary way!
menu = {
    "Margherita":  {"price": 8.99,  "category": "pizza", "veg": True},
    "Pepperoni":   {"price": 10.99, "category": "pizza", "veg": False},
    "BBQ Chicken": {"price": 12.99, "category": "pizza", "veg": False},
    "Caesar Salad":{"price": 7.50,  "category": "salad", "veg": True},
    "Tiramisu":    {"price": 5.99,  "category": "dessert","veg": True},
}

print(f"Menu has {len(menu)} items")
print()

# Accessing by key — instant!
item = "Pepperoni"
print(f"Price of {item}: £{menu[item]['price']}")
print(f"Is vegetarian: {menu[item]['veg']}")
print()

# All keys and values
print("KEYS:   ", list(menu.keys()))
print("VALUES: ", [f"£{v['price']}" for v in menu.values()])
print()

# Types of values — anything goes!
customer = {
    "name":    "Alice",
    "age":     28,
    "orders":  ["Margherita", "Tiramisu"],    # list as value!
    "loyalty": True,
    "balance": 15.50,
    "address": {"street": "10 Main St", "city": "London"},  # nested dict!
}
print(f"Customer: {customer['name']}, Age: {customer['age']}")
print(f"City: {customer['address']['city']}")  # nested access
print(f"Orders: {customer['orders']}")`,
                explanation: `🍕 <strong>Dictionaries Introduction Complete!</strong><br><br>

<strong>What Is a Dictionary?</strong><br>
• Key → Value pairs<br>
• Keys must be unique and hashable<br>
• Values can be anything<br>
• O(1) lookup by key<br><br>

<strong>Priya's Insight:</strong><br>
"Dicts replace parallel lists — cleaner!" 🍕`
            }
        },

        // ─── SECTION 2: CREATING & ACCESSING ─────────────────────
        {
            id: "creating-accessing-dicts",
            title: "🏗️ Creating & Accessing Dictionaries",
            content: `
                <h3>🏗️ Creating & Accessing Dictionaries</h3>

                <div class="visual-container">
                    <h4>🏗️ All Ways to Create a Dictionary</h4>
                    <svg viewBox="0 0 900 640" style="max-width:100%;height:auto;">
                        <rect width="900" height="640" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">5 Ways to Create a Dictionary</text>

                        <!-- Method 1: Literal -->
                        <rect x="50" y="55" width="380" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="240" y="83" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">1. Curly Brace Literal</text>
                        <text x="70" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">d = {"key": "value", "age": 25}</text>
                        <text x="70" y="132" fill="#94a3b8" font-size="12">Most common — readable and clear</text>

                        <!-- Method 2: dict() -->
                        <rect x="470" y="55" width="380" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="660" y="83" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">2. dict() Constructor</text>
                        <text x="490" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">d = dict(name="Alice", age=25)</text>
                        <text x="490" y="132" fill="#94a3b8" font-size="12">Keys become strings automatically</text>

                        <!-- Method 3: fromkeys -->
                        <rect x="50" y="175" width="380" height="100" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="240" y="203" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">3. dict.fromkeys()</text>
                        <text x="70" y="230" fill="#e2e8f0" font-size="13" font-family="monospace">d = dict.fromkeys(["a","b","c"], 0)</text>
                        <text x="70" y="252" fill="#94a3b8" font-size="12">→ {"a":0, "b":0, "c":0}</text>

                        <!-- Method 4: Dict comprehension -->
                        <rect x="470" y="175" width="380" height="100" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="660" y="203" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">4. Dict Comprehension</text>
                        <text x="490" y="230" fill="#e2e8f0" font-size="13" font-family="monospace">{k:v for k,v in pairs}</text>
                        <text x="490" y="252" fill="#94a3b8" font-size="12">{x:x**2 for x in range(5)}</text>

                        <!-- Method 5: zip -->
                        <rect x="50" y="295" width="800" height="100" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="450" y="323" text-anchor="middle" fill="#8b5cf6" font-size="15" font-weight="bold">5. zip() Two Lists Together</text>
                        <text x="70" y="350" fill="#e2e8f0" font-size="13" font-family="monospace">keys = ["name","age","city"]</text>
                        <text x="370" y="350" fill="#e2e8f0" font-size="13" font-family="monospace">vals = ["Alice", 28, "London"]</text>
                        <text x="70" y="378" fill="#8b5cf6" font-size="13" font-family="monospace">d = dict(zip(keys, vals))  →  {"name":"Alice", "age":28, "city":"London"}</text>

                        <!-- ACCESSING section -->
                        <text x="450" y="430" text-anchor="middle" fill="#818cf8" font-size="18" font-weight="bold">Accessing Values</text>

                        <!-- d[key] -->
                        <rect x="50" y="445" width="380" height="80" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="80" y="473" fill="#10b981" font-size="14" font-weight="bold">d["key"]  — Direct access</text>
                        <text x="80" y="495" fill="#e2e8f0" font-size="13" font-family="monospace">menu["Pepperoni"] → 10.99</text>
                        <text x="80" y="513" fill="#ef4444" font-size="12">Raises KeyError if key not found!</text>

                        <!-- .get() -->
                        <rect x="470" y="445" width="380" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="500" y="473" fill="#f59e0b" font-size="14" font-weight="bold">d.get(key, default) — Safe</text>
                        <text x="500" y="495" fill="#e2e8f0" font-size="13" font-family="monospace">menu.get("Sushi", "Not found")</text>
                        <text x="500" y="513" fill="#10b981" font-size="12">Returns default if key missing ✅</text>

                        <!-- Nested -->
                        <rect x="50" y="540" width="800" height="80" fill="#1e293b" stroke="#06b6d4" stroke-width="2" rx="8"/>
                        <text x="80" y="568" fill="#06b6d4" font-size="14" font-weight="bold">Nested Dict Access</text>
                        <text x="80" y="593" fill="#e2e8f0" font-size="13" font-family="monospace">customer["address"]["city"]  →  "London"</text>
                        <text x="480" y="593" fill="#94a3b8" font-size="12">Chain as many levels as needed</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>d[key] vs d.get(key) — Always Know Which to Use!</h4>
                        <pre style="background:#000;color:#f59e0b;padding:14px;border-radius:8px;font-size:14px;">
menu = {"Margherita": 8.99, "Pepperoni": 10.99}

# Direct access — DANGER if key might not exist
price = menu["Sushi"]       # ❌ KeyError: 'Sushi'

# .get() — safe, returns None or your default
price = menu.get("Sushi")           # None (no error!)
price = menu.get("Sushi", 0.0)     # 0.0 (custom default!)
price = menu.get("Margherita", 0)  # 8.99 (found!)

# Priya's rule: use .get() when key might be missing
#               use d[key] when key MUST exist (fail loudly)</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# CREATING & ACCESSING DICTIONARIES

print("=" * 65)
print("🏗️  CREATING & ACCESSING DICTIONARIES")
print("=" * 65)
print()

# All creation methods
print("5 CREATION METHODS:")

# 1. Literal
menu1 = {"Margherita": 8.99, "Pepperoni": 10.99}
print(f"1. Literal:      {menu1}")

# 2. dict() keyword
customer = dict(name="Alice", age=28, city="London")
print(f"2. dict():       {customer}")

# 3. fromkeys
scores = dict.fromkeys(["math","english","science"], 0)
print(f"3. fromkeys():   {scores}")

# 4. comprehension
squares = {x: x**2 for x in range(1, 6)}
print(f"4. Comprehension:{squares}")

# 5. zip
keys  = ["name", "price", "veg"]
vals  = ["Margherita", 8.99, True]
from_zip = dict(zip(keys, vals))
print(f"5. zip():        {from_zip}")
print()

# ACCESSING
print("ACCESSING VALUES:")
menu = {"Margherita": 8.99, "Pepperoni": 10.99, "BBQ": 12.99}

print(f"  menu['Pepperoni']:            {menu['Pepperoni']}")
print(f"  menu.get('BBQ'):              {menu.get('BBQ')}")
print(f"  menu.get('Sushi'):            {menu.get('Sushi')}")
print(f"  menu.get('Sushi', 'N/A'):     {menu.get('Sushi', 'N/A')}")
print()

# NESTED ACCESS
print("NESTED DICT ACCESS:")
order = {
    "id": 101,
    "customer": {"name": "Alice", "table": 7},
    "items": ["Margherita", "Pepperoni"],
    "total": 19.98
}
print(f"  Order #{order['id']}")
print(f"  Customer: {order['customer']['name']} (Table {order['customer']['table']})")
print(f"  Items: {order['items']}")
print(f"  Total: £{order['total']}")
print()

# Checking keys
print("CHECKING KEYS:")
print(f"  'Pepperoni' in menu: {'Pepperoni' in menu}")
print(f"  'Sushi' in menu:     {'Sushi' in menu}")
print(f"  'Sushi' not in menu: {'Sushi' not in menu}")`,
                explanation: `🏗️ <strong>Dictionary Creation & Access Mastered!</strong><br><br>

<strong>5 Creation Methods:</strong><br>
• <code>{}</code> — literal<br>
• <code>dict()</code> — keyword args<br>
• <code>dict.fromkeys()</code> — default values<br>
• <code>{k:v for ...}</code> — comprehension<br>
• <code>dict(zip())</code> — from 2 lists<br><br>

<strong>Priya's Rule:</strong><br>
"Use .get() when key might be missing!" 🍕`
            }
        },

        // ─── SECTION 3: DICT METHODS ──────────────────────────────
        {
            id: "dict-methods",
            title: "🔧 Dictionary Methods – Complete Reference",
            content: `
                <h3>🔧 Dictionary Methods – The Complete Toolkit</h3>

                <div class="visual-container">
                    <h4>🔧 All Dictionary Methods</h4>
                    <svg viewBox="0 0 900 820" style="max-width:100%;height:auto;">
                        <rect width="900" height="820" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Complete Dictionary Methods Reference</text>

                        <!-- Header -->
                        <rect x="50" y="52" width="800" height="38" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="6"/>
                        <text x="180" y="77" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="bold">Method</text>
                        <text x="650" y="77" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="bold">Description + Example</text>

                        <!-- keys -->
                        <rect x="50" y="98" width="800" height="52" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="70" y="130" fill="#10b981" font-size="14" font-weight="bold">.keys()</text>
                        <text x="250" y="130" fill="#e2e8f0" font-size="13" font-family="monospace">dict_keys(["Margherita","Pepperoni",...])  — live view of keys</text>

                        <!-- values -->
                        <rect x="50" y="158" width="800" height="52" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="70" y="190" fill="#3b82f6" font-size="14" font-weight="bold">.values()</text>
                        <text x="250" y="190" fill="#e2e8f0" font-size="13" font-family="monospace">dict_values([8.99, 10.99, ...])  — live view of values</text>

                        <!-- items -->
                        <rect x="50" y="218" width="800" height="52" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="70" y="250" fill="#f59e0b" font-size="14" font-weight="bold">.items()</text>
                        <text x="250" y="250" fill="#e2e8f0" font-size="13" font-family="monospace">dict_items([("Margherita",8.99),...])  — use in for loops!</text>

                        <!-- get -->
                        <rect x="50" y="278" width="800" height="52" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="6"/>
                        <text x="70" y="310" fill="#ec4899" font-size="14" font-weight="bold">.get(key, default)</text>
                        <text x="250" y="310" fill="#e2e8f0" font-size="13" font-family="monospace">menu.get("Sushi", 0)  → 0  (safe, no KeyError)</text>

                        <!-- setdefault -->
                        <rect x="50" y="338" width="800" height="52" fill="#1e293b" stroke="#8b5cf6" stroke-width="2" rx="6"/>
                        <text x="70" y="370" fill="#8b5cf6" font-size="14" font-weight="bold">.setdefault(key, default)</text>
                        <text x="250" y="370" fill="#e2e8f0" font-size="13" font-family="monospace">d.setdefault("visits", 0)  — get or set if missing</text>

                        <!-- update -->
                        <rect x="50" y="398" width="800" height="52" fill="#1e293b" stroke="#06b6d4" stroke-width="2" rx="6"/>
                        <text x="70" y="430" fill="#06b6d4" font-size="14" font-weight="bold">.update(other)</text>
                        <text x="250" y="430" fill="#e2e8f0" font-size="13" font-family="monospace">d.update({"key": "val"})  — merge/overwrite keys</text>

                        <!-- pop -->
                        <rect x="50" y="458" width="800" height="52" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="70" y="490" fill="#ef4444" font-size="14" font-weight="bold">.pop(key, default)</text>
                        <text x="250" y="490" fill="#e2e8f0" font-size="13" font-family="monospace">menu.pop("Pepperoni")  → 10.99  (removes + returns value)</text>

                        <!-- popitem -->
                        <rect x="50" y="518" width="800" height="52" fill="#1e293b" stroke="#f97316" stroke-width="2" rx="6"/>
                        <text x="70" y="550" fill="#f97316" font-size="14" font-weight="bold">.popitem()</text>
                        <text x="250" y="550" fill="#e2e8f0" font-size="13" font-family="monospace">d.popitem()  → ("last_key", last_val)  — removes last item</text>

                        <!-- copy -->
                        <rect x="50" y="578" width="380" height="52" fill="#1e293b" stroke="#14b8a6" stroke-width="2" rx="6"/>
                        <text x="70" y="610" fill="#14b8a6" font-size="14" font-weight="bold">.copy()</text>
                        <text x="70" y="626" fill="#94a3b8" font-size="12">Shallow copy of the dict</text>

                        <!-- clear -->
                        <rect x="470" y="578" width="380" height="52" fill="#1e293b" stroke="#64748b" stroke-width="2" rx="6"/>
                        <text x="490" y="610" fill="#64748b" font-size="14" font-weight="bold">.clear()</text>
                        <text x="490" y="626" fill="#94a3b8" font-size="12">Remove all items → {}</text>

                        <!-- Merge operator -->
                        <rect x="50" y="648" width="800" height="80" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="10"/>
                        <text x="450" y="678" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">Python 3.9+ Merge Operators</text>
                        <text x="70" y="708" fill="#e2e8f0" font-size="13" font-family="monospace">merged = d1 | d2      # new merged dict  (3.9+)</text>
                        <text x="480" y="708" fill="#e2e8f0" font-size="13" font-family="monospace">d1 |= d2              # update d1 in-place (3.9+)</text>

                        <!-- Dict comprehension -->
                        <rect x="50" y="745" width="800" height="60" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="450" y="773" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">Dict Comprehension</text>
                        <text x="70" y="796" fill="#e2e8f0" font-size="13" font-family="monospace">{k:v for k,v in d.items() if condition}  |  {k:f(v) for k,v in d.items()}</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# DICTIONARY METHODS – ALL DEMONSTRATED

menu = {
    "Margherita":  8.99,
    "Pepperoni":   10.99,
    "BBQ Chicken": 12.99,
    "Caesar Salad":7.50,
}
print("Menu:", menu)
print()

# Keys, values, items
print("VIEWS:")
print(f"  .keys():   {list(menu.keys())}")
print(f"  .values(): {list(menu.values())}")
print(f"  .items():  {list(menu.items())[:2]}... ")
print()

# Looping with .items()
print("MENU LISTING:")
for item, price in menu.items():
    bar = "★" * int(price)
    print(f"  {item:<15} £{price:<6.2f} {bar}")
print()

# .get() and .setdefault()
print("GET & SETDEFAULT:")
print(f"  .get('Sushi'):           {menu.get('Sushi')}")
print(f"  .get('Sushi', 'N/A'):   {menu.get('Sushi', 'N/A')}")

orders = {}
for customer in ["Alice", "Bob", "Alice", "Carol", "Alice"]:
    orders[customer] = orders.get(customer, 0) + 1  # count orders
print(f"  Order counts: {orders}")
print()

# .update()
print("UPDATE:")
menu.update({"Tiramisu": 5.99, "Margherita": 9.49})  # new + update existing
print(f"  After update: {menu}")
print()

# .pop() and .popitem()
print("POP:")
removed_price = menu.pop("Caesar Salad")
print(f"  pop('Caesar Salad'): removed £{removed_price}")
safe_pop = menu.pop("Sushi", "Not found")
print(f"  pop('Sushi', 'Not found'): {safe_pop}")
last = menu.popitem()
print(f"  popitem(): removed {last}")
print()

# Dict comprehension
print("DICT COMPREHENSION:")
expensive = {k: v for k, v in menu.items() if v > 9}
discounted = {k: round(v * 0.9, 2) for k, v in menu.items()}
print(f"  Expensive (>£9): {expensive}")
print(f"  10% off: {discounted}")`,
                explanation: `🔧 <strong>All Dict Methods Mastered!</strong><br><br>

<strong>Read:</strong><br>
<code>.keys()</code> <code>.values()</code> <code>.items()</code><br><br>

<strong>Safe Access:</strong><br>
<code>.get(k, default)</code> <code>.setdefault(k, v)</code><br><br>

<strong>Modify:</strong><br>
<code>.update()</code> merge dicts<br>
<code>.pop(k)</code> remove + return<br>
<code>.popitem()</code> remove last<br><br>

<strong>Priya's Fav:</strong><br>
".items() for loops + .get() for safety!" 🍕`
            }
        },

        // ─── SECTION 4: ADVANCED PATTERNS ────────────────────────
        {
            id: "dict-advanced-patterns",
            title: "⚡ Advanced Dict Patterns – Counter, DefaultDict & More",
            content: `
                <h3>⚡ Advanced Dictionary Patterns</h3>

                <div class="visual-container">
                    <h4>⚡ Advanced Dict Tools – collections Module</h4>
                    <svg viewBox="0 0 900 540" style="max-width:100%;height:auto;">
                        <rect width="900" height="540" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Advanced Dict Tools from collections</text>

                        <!-- Counter -->
                        <rect x="50" y="60" width="800" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="450" y="90" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">Counter — Count Everything Automatically!</text>
                        <text x="70" y="118" fill="#e2e8f0" font-size="13" font-family="monospace">from collections import Counter</text>
                        <text x="70" y="140" fill="#e2e8f0" font-size="13" font-family="monospace">orders = Counter(["pizza","burger","pizza","salad","pizza","burger"])</text>
                        <text x="70" y="162" fill="#10b981" font-size="13" font-family="monospace">→ Counter({"pizza":3, "burger":2, "salad":1})</text>
                        <text x="400" y="180" fill="#f59e0b" font-size="13" font-family="monospace">orders.most_common(2) → [("pizza",3),("burger",2)]</text>

                        <!-- defaultdict -->
                        <rect x="50" y="210" width="800" height="130" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="450" y="240" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">defaultdict — Never KeyError on Missing Keys!</text>
                        <text x="70" y="268" fill="#e2e8f0" font-size="13" font-family="monospace">from collections import defaultdict</text>
                        <text x="70" y="290" fill="#e2e8f0" font-size="13" font-family="monospace">d = defaultdict(list)   # default = empty list</text>
                        <text x="70" y="312" fill="#3b82f6" font-size="13" font-family="monospace">d["pizza"].append("Alice")  # no KeyError even if key is new!</text>
                        <text x="400" y="332" fill="#94a3b8" font-size="13" font-family="monospace">→ {"pizza": ["Alice"]}</text>

                        <!-- OrderedDict -->
                        <rect x="50" y="360" width="370" height="160" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="235" y="390" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">OrderedDict</text>
                        <text x="70" y="418" fill="#e2e8f0" font-size="12" font-family="monospace">from collections import OrderedDict</text>
                        <text x="70" y="440" fill="#e2e8f0" font-size="12" font-family="monospace">od = OrderedDict()</text>
                        <text x="70" y="462" fill="#94a3b8" font-size="12">Preserves insertion order</text>
                        <text x="70" y="482" fill="#94a3b8" font-size="12">move_to_end(), popitem(last=)</text>

                        <!-- ChainMap -->
                        <rect x="480" y="360" width="370" height="160" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="12"/>
                        <text x="665" y="390" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">ChainMap</text>
                        <text x="500" y="418" fill="#e2e8f0" font-size="12" font-family="monospace">from collections import ChainMap</text>
                        <text x="500" y="440" fill="#e2e8f0" font-size="12" font-family="monospace">cm = ChainMap(d1, d2, d3)</text>
                        <text x="500" y="462" fill="#94a3b8" font-size="12">Merge dicts without copying</text>
                        <text x="500" y="482" fill="#94a3b8" font-size="12">Search d1 first, then d2, d3</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">🔑 Key Advanced Patterns</h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Grouping with defaultdict</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
from collections import defaultdict

# Group menu items by category
menu_items = [
    ("Margherita", "pizza"), ("Pepperoni", "pizza"),
    ("Caesar Salad", "salad"), ("Tiramisu", "dessert"),
]
by_category = defaultdict(list)
for name, category in menu_items:
    by_category[category].append(name)
# {"pizza": ["Margherita","Pepperoni"], "salad": [...], ...}</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Nested Dict Patterns</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Build nested from flat data
orders = [
    {"customer": "Alice", "item": "pizza",  "qty": 2},
    {"customer": "Alice", "item": "salad",  "qty": 1},
    {"customer": "Bob",   "item": "burger", "qty": 3},
]
# Group by customer
by_customer = defaultdict(list)
for order in orders:
    by_customer[order["customer"]].append(
        {"item": order["item"], "qty": order["qty"]}
    )
# {"Alice": [{"item":"pizza","qty":2},{"item":"salad","qty":1}], ...}</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>Dict as a Switch/Dispatch</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Use dict instead of long if/elif chain
def apply_discount(amount, code):
    discounts = {
        "SAVE10": 0.10,
        "SAVE20": 0.20,
        "HALF":   0.50,
    }
    rate = discounts.get(code, 0)   # 0 if invalid code
    return amount * (1 - rate)

print(apply_discount(20, "SAVE10"))  # 18.0
print(apply_discount(20, "HALF"))    # 10.0
print(apply_discount(20, "NOPE"))    # 20.0 (no discount)</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# ADVANCED DICT PATTERNS

from collections import Counter, defaultdict

print("=" * 65)
print("⚡ ADVANCED DICTIONARY PATTERNS")
print("=" * 65)
print()

# COUNTER
print("COUNTER – Automatic Frequency Count:")
orders = ["pizza","burger","pizza","salad","pizza","burger","pizza","tacos"]
counts = Counter(orders)
print(f"  Orders: {orders}")
print(f"  Counts: {dict(counts)}")
print(f"  Top 2: {counts.most_common(2)}")
print()

# Word frequency
text = "python is great python is easy python programming is fun"
word_freq = Counter(text.split())
print(f"  Most common words: {word_freq.most_common(3)}")
print()

# DEFAULTDICT — grouping
print("DEFAULTDICT – Grouping:")
menu_items = [
    ("Margherita","pizza"),("Pepperoni","pizza"),("BBQ Chicken","pizza"),
    ("Caesar Salad","salad"),("Garden Salad","salad"),
    ("Tiramisu","dessert"),("Cheesecake","dessert"),
]
by_category = defaultdict(list)
for name, cat in menu_items:
    by_category[cat].append(name)

for cat, items in by_category.items():
    print(f"  {cat.upper()}: {items}")
print()

# DICT AS DISPATCH TABLE
print("DICT DISPATCH (replaces if/elif):")
def apply_discount(amount, code):
    discounts = {"SAVE10":0.10, "SAVE20":0.20, "HALF":0.50, "VIP":0.30}
    rate = discounts.get(code.upper(), 0)
    saved = amount * rate
    return amount - saved, saved

codes = ["SAVE10", "VIP", "NOPE", "HALF"]
for code in codes:
    total, saved = apply_discount(20.00, code)
    print(f"  Code {code:<8}: £{total:.2f} (saved £{saved:.2f})")
print()

# MERGING DICTS
print("MERGING DICTS:")
base_menu   = {"Margherita": 8.99, "Pepperoni": 10.99}
specials    = {"Truffle Pizza": 18.99, "Margherita": 9.49}

# Method 1: update (modifies original)
merged1 = {**base_menu, **specials}  # unpacking merge
print(f"  **merge: {merged1}")

# Comprehension to invert a dict
prices    = {"Margherita": 8.99, "Pepperoni": 10.99, "BBQ": 12.99}
by_price  = {v: k for k, v in prices.items()}
print(f"  Inverted: {by_price}")`,
                explanation: `⚡ <strong>Advanced Patterns Mastered!</strong><br><br>

<strong>Counter:</strong><br>
Auto-counts items, .most_common()<br><br>

<strong>defaultdict:</strong><br>
Never KeyError, great for grouping<br><br>

<strong>Dict dispatch:</strong><br>
Replace if/elif chains cleanly<br><br>

<strong>{**d1, **d2}:</strong><br>
Merge dicts in one line!<br><br>

<strong>Priya's Fav:</strong><br>
"Counter for order stats instantly!" 🍕`
            }
        },

        // ─── SECTION 5: PERFORMANCE & ITERATION ──────────────────
        {
            id: "dict-iteration-performance",
            title: "🔄 Iteration & Real-World Patterns",
            content: `
                <h3>🔄 Iterating Dictionaries & Real-World Patterns</h3>

                <div class="visual-container">
                    <h4>🔄 All Ways to Iterate a Dictionary</h4>
                    <svg viewBox="0 0 900 480" style="max-width:100%;height:auto;">
                        <rect width="900" height="480" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Iterating Dictionaries – All 4 Ways</text>

                        <!-- for k in d -->
                        <rect x="50" y="60" width="800" height="88" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="90" fill="#10b981" font-size="16" font-weight="bold">for key in menu:</text>
                        <text x="80" y="115" fill="#e2e8f0" font-size="13" font-family="monospace">    print(key, menu[key])   # Iterates over KEYS by default</text>
                        <text x="640" y="140" fill="#94a3b8" font-size="12">→ "Margherita" "Pepperoni"...</text>

                        <!-- for k in d.keys() -->
                        <rect x="50" y="165" width="800" height="65" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="195" fill="#3b82f6" font-size="16" font-weight="bold">for key in menu.keys():</text>
                        <text x="380" y="195" fill="#94a3b8" font-size="13">Same as above, explicit and readable</text>

                        <!-- for v in d.values() -->
                        <rect x="50" y="248" width="800" height="65" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="278" fill="#f59e0b" font-size="16" font-weight="bold">for value in menu.values():</text>
                        <text x="380" y="278" fill="#94a3b8" font-size="13">Only need the values (e.g., sum, max)</text>

                        <!-- for k,v in d.items() -->
                        <rect x="50" y="331" width="800" height="88" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="80" y="361" fill="#ec4899" font-size="16" font-weight="bold">for key, value in menu.items():</text>
                        <text x="80" y="386" fill="#e2e8f0" font-size="13" font-family="monospace">    print(f"{key}: £{value}")   # BEST for key + value together</text>
                        <text x="640" y="410" fill="#f59e0b" font-size="12">⬅ Use this most!</text>

                        <!-- Bottom note -->
                        <rect x="50" y="437" width="800" height="36" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="6"/>
                        <text x="450" y="461" text-anchor="middle" fill="#818cf8" font-size="13">
                            Never modify a dict while iterating it — iterate a copy or build a new one!
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">🎯 Priya's Real Restaurant Patterns</h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Filtering & Transforming</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
menu = {"Margherita":8.99,"Pepperoni":10.99,"BBQ":12.99,"Salad":7.50}

# Filter: only cheap items
cheap = {k:v for k,v in menu.items() if v < 10}

# Transform: apply 20% discount
discounted = {k: round(v*0.8, 2) for k,v in menu.items()}

# Invert: price → name
by_price = {v: k for k,v in menu.items()}

# Sort by value
sorted_menu = dict(sorted(menu.items(), key=lambda x: x[1]))</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Nested Dict – JSON-Style Data</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Work with nested/JSON-like data
restaurant = {
    "name": "Priya's Kitchen",
    "tables": {
        1: {"capacity": 4, "occupied": True},
        2: {"capacity": 2, "occupied": False},
    },
    "menu": {
        "pizza": {"Margherita": 8.99, "Pepperoni": 10.99},
    }
}
# Find available tables
available = [t for t,info in restaurant["tables"].items()
             if not info["occupied"]]

# Deeply nested access with .get() chains
city = restaurant.get("location", {}).get("city", "Unknown")</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# DICT ITERATION & REAL-WORLD PATTERNS

print("=" * 65)
print("🔄 DICT ITERATION & PATTERNS")
print("=" * 65)
print()

menu = {
    "Margherita":   {"price": 8.99,  "category": "pizza",  "veg": True},
    "Pepperoni":    {"price": 10.99, "category": "pizza",  "veg": False},
    "BBQ Chicken":  {"price": 12.99, "category": "pizza",  "veg": False},
    "Caesar Salad": {"price": 7.50,  "category": "salad",  "veg": True},
    "Tiramisu":     {"price": 5.99,  "category": "dessert","veg": True},
}

# 1. Iterate keys
print("1. KEYS ONLY:")
for item in menu:
    print(f"   {item}")
print()

# 2. Iterate values
print("2. VALUES — Total revenue potential:")
prices = [v["price"] for v in menu.values()]
print(f"   Prices: {prices}")
print(f"   Average: £{sum(prices)/len(prices):.2f}")
print()

# 3. Iterate items — best!
print("3. ITEMS — Full menu printout:")
for name, details in menu.items():
    veg = "🌿" if details["veg"] else "🍖"
    print(f"   {veg} {name:<15} £{details['price']:.2f}  [{details['category']}]")
print()

# Filtering with comprehension
print("4. VEGETARIAN MENU:")
veg_menu = {k: v for k, v in menu.items() if v["veg"]}
for name, details in veg_menu.items():
    print(f"   🌿 {name}: £{details['price']:.2f}")
print()

# Sorting
print("5. SORTED BY PRICE:")
sorted_menu = dict(sorted(menu.items(), key=lambda x: x[1]["price"]))
for name, details in sorted_menu.items():
    bar = "£" * int(details["price"])
    print(f"   {name:<15} £{details['price']:.2f}  {bar}")
print()

# Grouping by category
print("6. GROUPED BY CATEGORY:")
from collections import defaultdict
by_cat = defaultdict(list)
for name, details in menu.items():
    by_cat[details["category"]].append(f"{name}(£{details['price']:.0f})")
for cat, items in by_cat.items():
    print(f"   {cat.upper()}: {', '.join(items)}")`,
                explanation: `🔄 <strong>Iteration & Patterns Mastered!</strong><br><br>

<strong>4 Iteration Methods:</strong><br>
• <code>for k in d</code> — keys<br>
• <code>for k in d.keys()</code> — explicit<br>
• <code>for v in d.values()</code> — values<br>
• <code>for k,v in d.items()</code> — both ⭐<br><br>

<strong>Comprehension Patterns:</strong><br>
• Filter: <code>{k:v for k,v in d.items() if cond}</code><br>
• Transform: <code>{k:f(v) for ...}</code><br>
• Sort: <code>sorted(d.items(), key=...)</code><br><br>

<strong>Priya's Law:</strong><br>
"Almost always use .items() in loops!" 🍕`
            }
        },

    ], // end sections

    practiceExercises: [
        { id: "ex1", difficulty: "Easy", title: "Exercise 1: Create Priya's Menu",
          description: "Create a dict with 5 menu items and prices",
          starterCode: `# Create a menu dict with 5 items: name → price
# Print: the dict, type, length, and one item's price
`,
          solution: `menu = {
    "Margherita":  8.99,
    "Pepperoni":   10.99,
    "BBQ Chicken": 12.99,
    "Caesar Salad":7.50,
    "Tiramisu":    5.99,
}
print(f"Menu: {menu}")
print(f"Type: {type(menu)}, Items: {len(menu)}")
print(f"Margherita costs: £{menu['Margherita']}")
print(f"Keys: {list(menu.keys())}")
print(f"Values: {list(menu.values())}")`,
          explanation: "Menu dict created! Keys are strings, values are floats — clean! 🍕" },

        { id: "ex2", difficulty: "Easy", title: "Exercise 2: Safe Access with .get()",
          description: "Practice d[key] vs d.get(key, default)",
          starterCode: `menu = {"Margherita": 8.99, "Pepperoni": 10.99}
# Try to access: Margherita, Sushi (safe), Sushi (with default)
`,
          solution: `menu = {"Margherita": 8.99, "Pepperoni": 10.99}

# Direct access (works)
print(f"Margherita: £{menu['Margherita']}")

# Safe access
print(f"Sushi (get): {menu.get('Sushi')}")
print(f"Sushi (default): £{menu.get('Sushi', 0.0)}")

# Danger! (shows the error)
try:
    price = menu["Sushi"]
except KeyError as e:
    print(f"KeyError caught: {e}")

# Check before access
item = "Sushi"
if item in menu:
    print(f"{item}: £{menu[item]}")
else:
    print(f"{item} not on menu")`,
          explanation: ".get() is your safety net — always use it for uncertain keys! 🛡️" },

        { id: "ex3", difficulty: "Easy", title: "Exercise 3: Add, Update & Delete",
          description: "Modify a dictionary in all the key ways",
          starterCode: `customer = {"name": "Alice", "age": 28, "city": "London"}
# Add: email, Update: age to 29, Delete: city
`,
          solution: `customer = {"name": "Alice", "age": 28, "city": "London"}
print(f"Start: {customer}")

# Add
customer["email"] = "alice@example.com"
print(f"After add email: {customer}")

# Update
customer["age"] = 29
print(f"After update age: {customer}")

# Delete with del
del customer["city"]
print(f"After del city: {customer}")

# Pop (delete + return)
popped = customer.pop("email")
print(f"Popped email: {popped}")
print(f"Final: {customer}")`,
          explanation: "Dict modification mastered! del removes, pop removes + returns! 📖" },

        { id: "ex4", difficulty: "Easy", title: "Exercise 4: Iterate with .items()",
          description: "Loop through a dict printing key and value",
          starterCode: `scores = {"Alice": 95, "Bob": 82, "Carol": 91, "Dave": 78}
# Print each name and score with a grade (A=90+, B=80+, C=70+)
`,
          solution: `scores = {"Alice": 95, "Bob": 82, "Carol": 91, "Dave": 78}
print("REPORT CARD:")
print("-" * 35)
for name, score in scores.items():
    grade = "A" if score >= 90 else "B" if score >= 80 else "C"
    bar   = "█" * (score // 10)
    print(f"  {name:<8} {score:>3}  {grade}  {bar}")
print("-" * 35)
avg = sum(scores.values()) / len(scores)
print(f"  Average: {avg:.1f}")
print(f"  Top: {max(scores, key=scores.get)}")`,
          explanation: ".items() in loops is the most Pythonic way to access both key and value! 🔄" },

        { id: "ex5", difficulty: "Easy", title: "Exercise 5: Dict Comprehension Basics",
          description: "Write your first dict comprehensions",
          starterCode: `prices = {"Margherita":8.99,"Pepperoni":10.99,"BBQ":12.99,"Salad":7.50}
# 1. 20% discount on all items
# 2. Only items under £10
`,
          solution: `prices = {"Margherita":8.99,"Pepperoni":10.99,"BBQ":12.99,"Salad":7.50}

# 20% discount
discounted = {k: round(v * 0.8, 2) for k, v in prices.items()}
print(f"Discounted: {discounted}")

# Filter under £10
cheap = {k: v for k, v in prices.items() if v < 10}
print(f"Under £10: {cheap}")

# Uppercase keys
upper_keys = {k.upper(): v for k, v in prices.items()}
print(f"Upper keys: {upper_keys}")

# Invert dict
by_price = {v: k for k, v in prices.items()}
print(f"Inverted: {by_price}")`,
          explanation: "Dict comprehensions: {k:v for k,v in d.items() if cond} — so elegant! 🎯" },

        { id: "ex6", difficulty: "Easy", title: "Exercise 6: Counting with .get()",
          description: "Build a word frequency counter manually",
          starterCode: `words = "the cat sat on the mat the cat ate the rat".split()
# Count each word's frequency using .get()
`,
          solution: `words = "the cat sat on the mat the cat ate the rat".split()
freq = {}
for word in words:
    freq[word] = freq.get(word, 0) + 1

print("Word frequencies:")
for word, count in sorted(freq.items(), key=lambda x: -x[1]):
    bar = "█" * count
    print(f"  {word:<6} {count}  {bar}")

print(f"  Total words: {len(words)}")
print(f"  Unique words: {len(freq)}")
print(f"  Most common: {max(freq, key=freq.get)}")`,
          explanation: "freq.get(word, 0) + 1 is the classic counter pattern! 📊" },

        { id: "ex7", difficulty: "Medium", title: "Exercise 7: Nested Dicts – Order System",
          description: "Build a restaurant order system with nested dicts",
          starterCode: `menu = {"Margherita":8.99,"Pepperoni":10.99,"BBQ Chicken":12.99}
# Create an order: {item: quantity}, calculate total
`,
          solution: `menu = {"Margherita": 8.99, "Pepperoni": 10.99, "BBQ Chicken": 12.99}

order = {
    "Margherita":  2,
    "Pepperoni":   1,
    "BBQ Chicken": 1,
}

print("ORDER RECEIPT:")
print("-" * 40)
total = 0
for item, qty in order.items():
    if item not in menu:
        print(f"  ❌ {item}: not available")
        continue
    price    = menu[item]
    subtotal = price * qty
    total   += subtotal
    print(f"  {item:<15} x{qty}  £{subtotal:.2f}")

print("-" * 40)
print(f"  TOTAL:              £{total:.2f}")
tax   = total * 0.20
print(f"  VAT (20%):          £{tax:.2f}")
print(f"  GRAND TOTAL:        £{total + tax:.2f}")`,
          explanation: "Order system with nested dict lookups — real restaurant logic! 🍕" },

        { id: "ex8", difficulty: "Medium", title: "Exercise 8: Counter from collections",
          description: "Use Counter for order frequency analysis",
          starterCode: `from collections import Counter
orders = ["pizza","burger","pizza","salad","pizza","burger","tacos","pizza"]
# Count, find top 2, find least ordered
`,
          solution: `from collections import Counter
orders = ["pizza","burger","pizza","salad","pizza","burger","tacos","pizza"]
c = Counter(orders)

print(f"Order counts: {dict(c)}")
print(f"Top 2: {c.most_common(2)}")
print(f"Least: {c.most_common()[-1]}")
print()
# Add more orders
c.update(["salad", "salad", "tacos"])
print(f"After update: {dict(c)}")

# Counter arithmetic
week1 = Counter({"pizza": 50, "burger": 30, "salad": 20})
week2 = Counter({"pizza": 45, "burger": 40, "salad": 10, "tacos": 15})
combined = week1 + week2
change   = week2 - week1  # only positive changes
print(f"Combined: {dict(combined)}")
print(f"Growth:   {dict(change)}")`,
          explanation: "Counter is a supercharged dict for frequency analysis! 📊" },

        { id: "ex9", difficulty: "Medium", title: "Exercise 9: defaultdict Grouping",
          description: "Group items by category using defaultdict",
          starterCode: `from collections import defaultdict
employees = [
    ("Alice","Engineering"),("Bob","Marketing"),
    ("Carol","Engineering"),("Dave","Marketing"),("Eve","Engineering"),
]
# Group employees by department
`,
          solution: `from collections import defaultdict
employees = [
    ("Alice","Engineering"),("Bob","Marketing"),
    ("Carol","Engineering"),("Dave","Marketing"),("Eve","Engineering"),
]

by_dept = defaultdict(list)
for name, dept in employees:
    by_dept[dept].append(name)

print("DEPARTMENTS:")
for dept, members in by_dept.items():
    print(f"  {dept} ({len(members)} people):")
    for m in members:
        print(f"    - {m}")

# Nested defaultdict
nested = defaultdict(lambda: defaultdict(int))
transactions = [("Alice","Jan",100),("Bob","Jan",80),("Alice","Feb",120)]
for name, month, amount in transactions:
    nested[name][month] += amount
print()
print("MONTHLY SALES:")
for name, months in nested.items():
    print(f"  {name}: {dict(months)}")`,
          explanation: "defaultdict for grouping — never KeyError, always clean! 📦" },

        { id: "ex10", difficulty: "Medium", title: "Exercise 10: Dict as Dispatch Table",
          description: "Replace if/elif with a dict-based dispatcher",
          starterCode: `# Build a command handler using a dict of functions
# Commands: help, quit, status, version
`,
          solution: `def cmd_help():    return "Available: help, quit, status, version"
def cmd_status():  return "All systems operational ✅"
def cmd_version(): return "App v2.0.1"
def cmd_quit():    return "Goodbye! 👋"

commands = {
    "help":    cmd_help,
    "status":  cmd_status,
    "version": cmd_version,
    "quit":    cmd_quit,
}

test_inputs = ["help", "status", "version", "unknown", "quit"]
for cmd in test_inputs:
    handler = commands.get(cmd)
    if handler:
        print(f"  > {cmd}: {handler()}")
    else:
        print(f"  > {cmd}: Unknown command. Type 'help'.")`,
          explanation: "Dict as dispatch table — clean alternative to long if/elif chains! 🎯" },

        { id: "ex11", difficulty: "Medium", title: "Exercise 11: Merge & Update Dicts",
          description: "Merge multiple dicts with different methods",
          starterCode: `defaults  = {"theme": "dark", "lang": "en", "volume": 50}
user_prefs= {"lang": "fr", "volume": 80}
session   = {"user": "Alice", "lang": "de"}
# Create final config: defaults < user_prefs < session (session wins)
`,
          solution: `defaults   = {"theme": "dark", "lang": "en", "volume": 50}
user_prefs = {"lang": "fr", "volume": 80}
session    = {"user": "Alice", "lang": "de"}

# Method 1: multiple updates
config1 = dict(defaults)
config1.update(user_prefs)
config1.update(session)
print(f"Via update:    {config1}")

# Method 2: ** unpacking (Python 3.5+)
config2 = {**defaults, **user_prefs, **session}
print(f"Via **merge:   {config2}")

# Show override chain
print()
print("Override chain:")
print(f"  defaults:   lang={defaults['lang']}")
print(f"  user_prefs: lang={user_prefs['lang']}  (overrides default)")
print(f"  session:    lang={session['lang']}    (overrides user)")
print(f"  final:      lang={config2['lang']}")`,
          explanation: "Later dict wins in merges! Perfect for config/settings systems! ⚙️" },

        { id: "ex12", difficulty: "Medium", title: "Exercise 12: Sort Dict by Value",
          description: "Sort a dict by values in different ways",
          starterCode: `scores = {"Alice":95,"Bob":82,"Carol":91,"Dave":78,"Eve":88}
# Sort by score: ascending and descending, get top 3
`,
          solution: `scores = {"Alice":95,"Bob":82,"Carol":91,"Dave":78,"Eve":88}

# Sort ascending
asc  = dict(sorted(scores.items(), key=lambda x: x[1]))
desc = dict(sorted(scores.items(), key=lambda x: x[1], reverse=True))

print("Ascending:")
for name, score in asc.items():
    print(f"  {name}: {score}")

print()
print("Descending (leaderboard):")
for rank, (name, score) in enumerate(desc.items(), 1):
    medal = {1:"🥇",2:"🥈",3:"🥉"}.get(rank, "  ")
    print(f"  {medal} #{rank} {name}: {score}")

# Top 3
top3 = dict(sorted(scores.items(), key=lambda x: -x[1])[:3])
print()
print(f"Top 3: {top3}")
print(f"Winner: {max(scores, key=scores.get)}")`,
          explanation: "sorted(d.items(), key=lambda x: x[1]) — the standard dict sort pattern! 📊" },

        { id: "ex13", difficulty: "Medium", title: "Exercise 13: setdefault Pattern",
          description: "Use setdefault to build grouped data structures",
          starterCode: `log_entries = [
    ("2024-01","INFO","Server started"),
    ("2024-01","ERROR","Disk full"),
    ("2024-02","INFO","Backup done"),
    ("2024-01","INFO","User logged in"),
]
# Group log entries by month using setdefault
`,
          solution: `log_entries = [
    ("2024-01","INFO","Server started"),
    ("2024-01","ERROR","Disk full"),
    ("2024-02","INFO","Backup done"),
    ("2024-01","INFO","User logged in"),
    ("2024-02","ERROR","Auth failed"),
]

by_month = {}
for month, level, msg in log_entries:
    by_month.setdefault(month, []).append(f"[{level}] {msg}")

print("LOGS BY MONTH:")
for month, entries in sorted(by_month.items()):
    print(f"  {month}:")
    for entry in entries:
        print(f"    {entry}")

# Also group by level
by_level = {}
for month, level, msg in log_entries:
    by_level.setdefault(level, []).append(msg)
print()
print(f"ERRORS: {by_level.get('ERROR', [])}")`,
          explanation: "setdefault is perfect for building grouped data — cleaner than if/else! 📋" },

        { id: "ex14", difficulty: "Hard", title: "Exercise 14: Nested Dict Navigation",
          description: "Parse and query complex nested JSON-like data",
          starterCode: `data = {
    "restaurant": {
        "name": "Priya's Kitchen",
        "tables": {1:{"seats":4,"occupied":True},2:{"seats":2,"occupied":False}},
        "menu": {
            "pizza": {"Margherita":8.99,"Pepperoni":10.99},
            "salad": {"Caesar":7.50,"Garden":6.50},
        }
    }
}
# Find: available tables, all items under £9, total menu size
`,
          solution: `data = {
    "restaurant": {
        "name": "Priya's Kitchen",
        "tables": {1:{"seats":4,"occupied":True},2:{"seats":2,"occupied":False},3:{"seats":6,"occupied":False}},
        "menu": {
            "pizza": {"Margherita":8.99,"Pepperoni":10.99,"BBQ":12.99},
            "salad": {"Caesar":7.50,"Garden":6.50},
            "dessert": {"Tiramisu":5.99,"Cheesecake":6.99},
        }
    }
}

r = data["restaurant"]
print(f"Restaurant: {r['name']}")

# Available tables
avail = {t:info for t,info in r["tables"].items() if not info["occupied"]}
print(f"Available tables: {list(avail.keys())} ({sum(v['seats'] for v in avail.values())} total seats)")

# All items flat + filtered
all_items = {}
for cat, items in r["menu"].items():
    for name, price in items.items():
        all_items[name] = {"price": price, "category": cat}

budget_items = {k:v for k,v in all_items.items() if v["price"] < 9}
print(f"Under £9: {list(budget_items.keys())}")
print(f"Total menu items: {len(all_items)}")
print(f"Categories: {list(r['menu'].keys())}")`,
          explanation: "Nested dict navigation with comprehensions — processing real-world JSON! 🗺️" },

        { id: "ex15", difficulty: "Hard", title: "Exercise 15: Inventory Management",
          description: "Build a complete inventory system with dict operations",
          starterCode: `# Build a stock management system with:
# - Restock, sell, check low stock
inventory = {"flour":50,"eggs":24,"butter":10,"milk":8,"sugar":30}
`,
          solution: `inventory = {"flour":50,"eggs":24,"butter":10,"milk":8,"sugar":30}
LOW_STOCK = 15

def restock(inv, item, qty):
    inv[item] = inv.get(item, 0) + qty

def sell(inv, item, qty):
    if inv.get(item, 0) >= qty:
        inv[item] -= qty
        return True
    return False

def low_stock_report(inv, threshold=15):
    return {k:v for k,v in inv.items() if v <= threshold}

print("INITIAL STOCK:")
for item, qty in sorted(inventory.items()):
    status = " ⚠️ LOW" if qty <= LOW_STOCK else ""
    print(f"  {item:<10} {qty:>4} units{status}")

sell(inventory, "eggs", 10)
sell(inventory, "milk", 5)
restock(inventory, "butter", 20)
restock(inventory, "cheese", 15)  # new item!

print()
print("AFTER TRANSACTIONS:")
for item, qty in sorted(inventory.items()):
    status = " ⚠️ LOW" if qty <= LOW_STOCK else ""
    print(f"  {item:<10} {qty:>4} units{status}")

low = low_stock_report(inventory)
print()
print(f"LOW STOCK ALERT: {low}")`,
          explanation: "Full inventory system using .get(), dict comprehension, restock/sell! 📦" },

        { id: "ex16", difficulty: "Hard", title: "Exercise 16: JSON-style Config System",
          description: "Build a layered config system with dict merging",
          starterCode: `# Build a configuration system with 3 layers:
# 1. Defaults (base), 2. Environment config, 3. User overrides
# Each layer overrides the previous
`,
          solution: `import copy

defaults = {
    "database": {"host": "localhost", "port": 5432, "timeout": 30},
    "cache":    {"ttl": 3600, "max_size": 1000},
    "logging":  {"level": "INFO", "file": "app.log"},
    "features": {"dark_mode": False, "beta": False},
}
production = {
    "database": {"host": "prod.db.server", "port": 5432},
    "logging":  {"level": "WARNING"},
    "features": {"beta": False},
}
user_prefs = {
    "features": {"dark_mode": True},
    "logging":  {"level": "DEBUG"},
}

def deep_merge(base, override):
    result = copy.deepcopy(base)
    for k, v in override.items():
        if isinstance(v, dict) and isinstance(result.get(k), dict):
            result[k] = deep_merge(result[k], v)
        else:
            result[k] = v
    return result

config = deep_merge(deep_merge(defaults, production), user_prefs)

print("FINAL CONFIG:")
for section, settings in config.items():
    print(f"  [{section}]")
    for k, v in settings.items():
        print(f"    {k}: {v}")`,
          explanation: "Deep merge for layered config — used in every real-world app! ⚙️" },

        { id: "ex17", difficulty: "Hard", title: "Exercise 17: Analytics Dashboard",
          description: "Build an analytics system from raw order data",
          starterCode: `orders = [
    {"item":"pizza","qty":2,"price":10.99,"customer":"Alice","day":"Mon"},
    {"item":"burger","qty":1,"price":8.50,"customer":"Bob","day":"Mon"},
    {"item":"pizza","qty":1,"price":10.99,"customer":"Carol","day":"Tue"},
    {"item":"salad","qty":3,"price":6.50,"customer":"Alice","day":"Tue"},
    {"item":"pizza","qty":2,"price":10.99,"customer":"Bob","day":"Wed"},
]
# Calculate: revenue by item, by day, top customer, avg order
`,
          solution: `from collections import defaultdict

orders = [
    {"item":"pizza","qty":2,"price":10.99,"customer":"Alice","day":"Mon"},
    {"item":"burger","qty":1,"price":8.50,"customer":"Bob","day":"Mon"},
    {"item":"pizza","qty":1,"price":10.99,"customer":"Carol","day":"Tue"},
    {"item":"salad","qty":3,"price":6.50,"customer":"Alice","day":"Tue"},
    {"item":"pizza","qty":2,"price":10.99,"customer":"Bob","day":"Wed"},
]

by_item     = defaultdict(lambda: {"qty":0,"revenue":0})
by_day      = defaultdict(float)
by_customer = defaultdict(float)

for o in orders:
    rev = o["qty"] * o["price"]
    by_item[o["item"]]["qty"]     += o["qty"]
    by_item[o["item"]]["revenue"] += rev
    by_day[o["day"]]              += rev
    by_customer[o["customer"]]    += rev

print("REVENUE BY ITEM:")
for item, data in sorted(by_item.items(), key=lambda x: -x[1]["revenue"]):
    print(f"  {item:<10} qty={data['qty']}  £{data['revenue']:.2f}")

print("REVENUE BY DAY:")
for day, rev in by_day.items():
    print(f"  {day}: £{rev:.2f}")

top_customer = max(by_customer, key=by_customer.get)
print(f"TOP CUSTOMER: {top_customer} (£{by_customer[top_customer]:.2f})")
print(f"TOTAL REVENUE: £{sum(by_day.values()):.2f}")`,
          explanation: "Analytics dashboard built entirely with defaultdict! Real data science patterns! 📊" },

        { id: "ex18", difficulty: "Hard", title: "Exercise 18: Dict Comprehension Pipeline",
          description: "Chain multiple dict comprehensions for data transformation",
          starterCode: `# Build a data transformation pipeline using dict comprehensions
products = {
    "P001": {"name":"Pizza","price":10.99,"category":"food","stock":50},
    "P002": {"name":"Burger","price":8.50,"category":"food","stock":3},
    "P003": {"name":"Cola","price":2.50,"category":"drink","stock":100},
    "P004": {"name":"Water","price":1.00,"category":"drink","stock":5},
    "P005": {"name":"Fries","price":3.50,"category":"food","stock":25},
}
`,
          solution: `products = {
    "P001": {"name":"Pizza","price":10.99,"category":"food","stock":50},
    "P002": {"name":"Burger","price":8.50,"category":"food","stock":3},
    "P003": {"name":"Cola","price":2.50,"category":"drink","stock":100},
    "P004": {"name":"Water","price":1.00,"category":"drink","stock":5},
    "P005": {"name":"Fries","price":3.50,"category":"food","stock":25},
}

# Pipeline step 1: add status flag
with_status = {
    k: {**v, "status": "low" if v["stock"] < 10 else "ok"}
    for k, v in products.items()
}

# Step 2: filter to food only
food_only = {k:v for k,v in with_status.items() if v["category"] == "food"}

# Step 3: apply 15% discount to food
discounted = {k: {**v, "sale_price": round(v["price"]*0.85, 2)}
              for k,v in food_only.items()}

# Step 4: sort by sale price
sorted_food = dict(sorted(discounted.items(), key=lambda x: x[1]["sale_price"]))

print("FOOD SALE MENU:")
for pid, item in sorted_food.items():
    alert = " ⚠️ LOW STOCK" if item["status"] == "low" else ""
    print(f"  [{pid}] {item['name']:<10} was £{item['price']:.2f} → £{item['sale_price']:.2f}{alert}")`,
          explanation: "Dict comprehension pipeline — transform data step-by-step cleanly! 🔄" },

        { id: "ex19", difficulty: "Hard", title: "Exercise 19: Two-way Mapping",
          description: "Build a bidirectional dictionary",
          starterCode: `# Build a BiDict (bidirectional dictionary) class
# that lets you look up by key OR by value
`,
          solution: `class BiDict:
    def __init__(self, data=None):
        self._forward = {}
        self._reverse = {}
        for k, v in (data or {}).items():
            self[k] = v
    
    def __setitem__(self, key, value):
        # Remove old reverse mapping if key exists
        if key in self._forward:
            del self._reverse[self._forward[key]]
        self._forward[key] = value
        self._reverse[value] = key
    
    def __getitem__(self, key):
        return self._forward[key]
    
    def get_by_value(self, value, default=None):
        return self._reverse.get(value, default)
    
    def __repr__(self):
        return f"BiDict({self._forward})"
    
    def __len__(self):
        return len(self._forward)

# Menu: name ↔ code
menu_codes = BiDict({
    "Margherita": "PZA001",
    "Pepperoni":  "PZA002",
    "Caesar":     "SLD001",
})
menu_codes["Tiramisu"] = "DST001"

print(f"BiDict: {menu_codes}")
print(f"Code for Margherita: {menu_codes['Margherita']}")
print(f"Name for PZA002:     {menu_codes.get_by_value('PZA002')}")
print(f"Unknown code:        {menu_codes.get_by_value('XXX', 'Not found')}")`,
          explanation: "Bidirectional dict — look up by key OR value! Two dicts in sync! 🔄" },

        { id: "ex20", difficulty: "Hard", title: "Exercise 20: Priya's Complete Restaurant App",
          description: "Build a full restaurant management system using all dict concepts!",
          starterCode: `# Build Priya's complete restaurant system with:
# - Menu management
# - Order processing
# - Customer loyalty tracking
# - Analytics dashboard
`,
          solution: `from collections import Counter, defaultdict

class RestaurantApp:
    def __init__(self, name):
        self.name       = name
        self.menu       = {}
        self.orders     = []
        self.customers  = defaultdict(lambda: {"visits":0,"total":0.0,"orders":[]})
    
    def add_item(self, name, price, category="main"):
        self.menu[name] = {"price":price,"category":category,"sold":0}
    
    def place_order(self, customer, items):
        order = {"customer":customer,"items":items,"total":0}
        for item, qty in items.items():
            if item in self.menu:
                subtotal = self.menu[item]["price"] * qty
                order["total"] += subtotal
                self.menu[item]["sold"] += qty
        self.orders.append(order)
        c = self.customers[customer]
        c["visits"] += 1
        c["total"]  += order["total"]
        c["orders"].append(order["total"])
        return order["total"]
    
    def top_items(self, n=3):
        return sorted(self.menu.items(), key=lambda x: -x[1]["sold"])[:n]
    
    def loyalty_tier(self, customer):
        total = self.customers[customer]["total"]
        return "Gold" if total>50 else "Silver" if total>20 else "Bronze"
    
    def daily_stats(self):
        if not self.orders: return {}
        totals = [o["total"] for o in self.orders]
        return {"orders":len(self.orders),"revenue":sum(totals),"avg":sum(totals)/len(totals)}

app = RestaurantApp("Priya's Kitchen")
for name, price, cat in [
    ("Margherita",8.99,"pizza"),("Pepperoni",10.99,"pizza"),
    ("Caesar Salad",7.50,"salad"),("Tiramisu",5.99,"dessert"),
]:
    app.add_item(name, price, cat)

# Place orders
app.place_order("Alice",  {"Margherita":2,"Tiramisu":1})
app.place_order("Bob",    {"Pepperoni":1,"Caesar Salad":1})
app.place_order("Alice",  {"Margherita":1,"Caesar Salad":2})
app.place_order("Carol",  {"Pepperoni":2,"Tiramisu":2})
app.place_order("Alice",  {"Pepperoni":1})

print(f"🍕 {app.name}")
print()
print("TOP ITEMS:")
for name, data in app.top_items():
    print(f"  {name:<15} {data['sold']} sold  £{data['price']:.2f}")

print()
print("CUSTOMER LOYALTY:")
for cust, data in app.customers.items():
    tier = app.loyalty_tier(cust)
    print(f"  {cust:<8} {tier:<8} visits={data['visits']}  total=£{data['total']:.2f}")

print()
stats = app.daily_stats()
print(f"DAILY STATS: {stats['orders']} orders | Revenue: £{stats['revenue']:.2f} | Avg: £{stats['avg']:.2f}")`,
          explanation: `🎉 <strong>COMPLETE RESTAURANT APP!</strong><br><br>

All dict concepts used:<br>
• Regular dicts for menu/orders<br>
• defaultdict for customers<br>
• .get() for safe lookups<br>
• Comprehensions for analysis<br>
• Counter patterns for top items<br><br>

<strong>Priya's app is serving! 🍕🏆</strong>` }
    ],

    summary: `
        <h3>🎉 Dictionaries Mastered!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4 style="font-size:20px;">Everything You Learned!</h4>
                <ul style="font-size:15px;line-height:1.8;margin-left:20px;margin-top:8px;">
                    <li>✅ Dict anatomy: key→value, ordered (3.7+), mutable, unique keys</li>
                    <li>✅ Creating: {} literals, dict(), fromkeys(), comprehensions, zip()</li>
                    <li>✅ Access: d[key] vs d.get(key, default)</li>
                    <li>✅ All methods: keys, values, items, get, setdefault, update, pop, popitem</li>
                    <li>✅ Advanced: Counter, defaultdict, dict dispatch, dict merging</li>
                    <li>✅ Iteration: for k,v in d.items() is the gold standard</li>
                    <li>✅ 20 exercises from basics to complete restaurant app!</li>
                </ul>
                <p style="font-size:17px;margin-top:14px;font-weight:bold;color:var(--success);">
                    Priya says: "Dicts are Python's most versatile data structure!" 🍕
                </p>
            </div>
        </div>
    `
};

console.log("✅ ULTIMATE Dictionaries module loaded — Priya's Restaurant is open!");