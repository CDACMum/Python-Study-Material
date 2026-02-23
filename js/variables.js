// Python Variables - Complete Tutorial Content in JavaScript Format

const variables = {
    title: "Python Variables",
    description: "Learn how to store and use data in your Python programs with variables",
    
    sections: [
        {
            id: "what-are-variables",
            title: "What Are Variables?",
            content: `
                <h2>What Are Variables? 🎁</h2>
                
                <div class="beginner-tip">
                    <strong>🌟 Think of it this way:</strong> A variable is like a labeled box where you can store information. 
                    You give the box a name, and then you can put things in it, look at what's inside, or even change what's in there!
                </div>

                <p>In Python, <strong>variables</strong> are containers that store data values. Instead of remembering numbers or 
                text directly, you give them a name and Python remembers them for you!</p>

                <h3>Real-World Scenario: Your Game Character</h3>
                <p>Imagine you're creating a simple video game. Your character needs:</p>
                <ul>
                    <li>A name (like "Mario")</li>
                    <li>A health score (like 100)</li>
                    <li>A level (like 1)</li>
                    <li>Whether they have a power-up (like True or False)</li>
                </ul>

                <p>Instead of writing these values over and over, you store them in variables:</p>

                <div class="code-example">
                    <pre><code>player_name = "Mario"
health = 100
level = 1
has_powerup = True

print("Player:", player_name)
print("Health:", health)
print("Level:", level)
print("Power-up:", has_powerup)</code></pre>
                </div>

                <div class="svg-container">
                    <svg viewBox="0 0 600 300" style="max-width: 600px; height: auto;">
                        <!-- Variable Boxes -->
                        <rect x="50" y="50" width="120" height="80" fill="#e3f2fd" stroke="#1976d2" stroke-width="2" rx="5"/>
                        <text x="110" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#1976d2">player_name</text>
                        <text x="110" y="105" text-anchor="middle" font-size="16" fill="#333">"Mario"</text>
                        
                        <rect x="200" y="50" width="120" height="80" fill="#f3e5f5" stroke="#7b1fa2" stroke-width="2" rx="5"/>
                        <text x="260" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#7b1fa2">health</text>
                        <text x="260" y="105" text-anchor="middle" font-size="16" fill="#333">100</text>
                        
                        <rect x="350" y="50" width="120" height="80" fill="#fff3e0" stroke="#f57c00" stroke-width="2" rx="5"/>
                        <text x="410" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#f57c00">level</text>
                        <text x="410" y="105" text-anchor="middle" font-size="16" fill="#333">1</text>
                        
                        <rect x="125" y="170" width="120" height="80" fill="#e8f5e9" stroke="#388e3c" stroke-width="2" rx="5"/>
                        <text x="185" y="195" text-anchor="middle" font-size="14" font-weight="bold" fill="#388e3c">has_powerup</text>
                        <text x="185" y="225" text-anchor="middle" font-size="16" fill="#333">True</text>
                        
                        <!-- Label -->
                        <text x="300" y="25" text-anchor="middle" font-size="16" font-weight="bold" fill="#555">Variables Store Different Types of Data</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# Try creating your own variables!
my_name = "Alex"
my_age = 15
favorite_subject = "Math"

print("Hi, I'm", my_name)
print("I am", my_age, "years old")
print("My favorite subject is", favorite_subject)`,
                explanation: "Click 'Run Code' to see how variables store and display information!"
            }
        },

        {
            id: "creating-variables",
            title: "Creating Variables",
            content: `
                <h2>Creating Variables (Variable Assignment) 📝</h2>

                <p>Creating a variable in Python is super simple! You just need three things:</p>

                <div class="step-by-step">
                    <h3>Step-by-Step: Creating a Variable</h3>
                    <ol>
                        <li><strong>Choose a name</strong> for your variable (like <code>age</code> or <code>score</code>)</li>
                        <li><strong>Use the equals sign (=)</strong> - this is called the "assignment operator"</li>
                        <li><strong>Write the value</strong> you want to store (like <code>15</code> or <code>"Hello"</code>)</li>
                    </ol>
                </div>

                <div class="beginner-tip">
                    <strong>💡 Pro Tip:</strong> The equals sign (=) in Python means "store this value" - not "these are equal" like in math class!
                </div>

                <h3>The Basic Syntax</h3>
                <div class="code-example">
                    <pre><code>variable_name = value</code></pre>
                </div>

                <h3>Real Examples:</h3>
                <div class="code-example">
                    <pre><code># Storing different types of information
age = 16
name = "Sarah"
height = 5.6
is_student = True
favorite_number = 7</code></pre>
                </div>

                <div class="svg-container">
                    <svg viewBox="0 0 600 200" style="max-width: 600px; height: auto;">
                        <!-- Assignment Visualization -->
                        <text x="80" y="50" font-size="18" font-weight="bold" fill="#1976d2">age</text>
                        <text x="150" y="50" font-size="24" font-weight="bold" fill="#f57c00">=</text>
                        <text x="200" y="50" font-size="18" font-weight="bold" fill="#388e3c">16</text>
                        
                        <!-- Arrows -->
                        <defs>
                            <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#666"/>
                            </marker>
                        </defs>
                        
                        <line x1="110" y1="70" x2="110" y2="110" stroke="#666" stroke-width="2" marker-end="url(#arrowhead)"/>
                        <line x1="175" y1="70" x2="175" y2="110" stroke="#666" stroke-width="2" marker-end="url(#arrowhead)"/>
                        <line x1="225" y1="70" x2="225" y2="110" stroke="#666" stroke-width="2" marker-end="url(#arrowhead)"/>
                        
                        <!-- Labels -->
                        <text x="60" y="140" font-size="14" fill="#555">Variable Name</text>
                        <text x="135" y="140" font-size="14" fill="#555">Assignment</text>
                        <text x="210" y="140" font-size="14" fill="#555">Value</text>
                        
                        <!-- Description -->
                        <text x="60" y="170" font-size="12" fill="#777">(What to call it)</text>
                        <text x="135" y="170" font-size="12" fill="#777">(Store command)</text>
                        <text x="210" y="170" font-size="12" fill="#777">(What to store)</text>
                    </svg>
                </div>

                <h3>Real-World Scenario: Birthday Party Planner</h3>
                <p>You're planning a birthday party and need to keep track of details:</p>

                <div class="code-example">
                    <pre><code># Party planning variables
guest_count = 20
party_theme = "Space Adventure"
cake_flavor = "Chocolate"
budget = 500
has_decorations = True

print("Planning a party for", guest_count, "guests")
print("Theme:", party_theme)
print("Cake flavor:", cake_flavor)
print("Budget: $" + str(budget))
print("Decorations ready?", has_decorations)</code></pre>
                </div>
            `,
            interactiveExample: {
                code: `# Create variables for your dream vacation!
destination = "Hawaii"
days = 7
budget = 2000
has_passport = True

print("I'm going to", destination)
print("For", days, "days")
print("Budget: $" + str(budget))
print("Passport ready?", has_passport)`,
                explanation: "Try changing the values and click 'Run Code' to see your vacation plan!"
            }
        },

        {
            id: "variable-naming-rules",
            title: "Variable Naming Rules",
            content: `
                <h2>Variable Naming Rules 📛</h2>

                <div class="beginner-tip">
                    <strong>🎯 Important:</strong> Python has specific rules for naming variables. Follow these rules, 
                    or your code won't work!
                </div>

                <div class="step-by-step">
                    <h3>The MUST Follow Rules (or Python will give errors!):</h3>
                    <ol>
                        <li><strong>Must start with a letter or underscore (_)</strong>
                            <ul>
                                <li>✅ Good: <code>name</code>, <code>_score</code>, <code>player1</code></li>
                                <li>❌ Bad: <code>1player</code>, <code>@name</code>, <code>-score</code></li>
                            </ul>
                        </li>
                        <li><strong>Can only contain letters, numbers, and underscores</strong>
                            <ul>
                                <li>✅ Good: <code>user_name</code>, <code>score123</code>, <code>level_2</code></li>
                                <li>❌ Bad: <code>user-name</code>, <code>score#</code>, <code>level.2</code></li>
                            </ul>
                        </li>
                        <li><strong>Case-sensitive (uppercase and lowercase matter!)</strong>
                            <ul>
                                <li><code>age</code>, <code>Age</code>, and <code>AGE</code> are THREE different variables!</li>
                            </ul>
                        </li>
                        <li><strong>Cannot use Python keywords (reserved words)</strong>
                            <ul>
                                <li>❌ Bad: <code>print</code>, <code>if</code>, <code>for</code>, <code>class</code></li>
                                <li>✅ Good: <code>my_print</code>, <code>user_if</code>, <code>my_class</code></li>
                            </ul>
                        </li>
                    </ol>
                </div>

                <div class="step-by-step" style="background-color: #e8f5e9;">
                    <h3>The SHOULD Follow Rules (Best Practices):</h3>
                    <ol>
                        <li><strong>Use descriptive names</strong>
                            <ul>
                                <li>✅ Good: <code>student_age</code>, <code>total_price</code></li>
                                <li>⚠️ Avoid: <code>x</code>, <code>a</code>, <code>temp</code></li>
                            </ul>
                        </li>
                        <li><strong>Use lowercase with underscores for multiple words</strong>
                            <ul>
                                <li>✅ Good: <code>user_name</code>, <code>high_score</code></li>
                                <li>⚠️ Avoid: <code>UserName</code>, <code>highscore</code></li>
                            </ul>
                        </li>
                        <li><strong>Keep names reasonable length</strong>
                            <ul>
                                <li>✅ Good: <code>player_health</code></li>
                                <li>⚠️ Too long: <code>the_current_players_health_points_value</code></li>
                            </ul>
                        </li>
                    </ol>
                </div>

                <div class="svg-container">
                    <svg viewBox="0 0 700 400" style="max-width: 700px; height: auto;">
                        <!-- Good Names Column -->
                        <text x="150" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="#388e3c">✅ Good Names</text>
                        <rect x="50" y="50" width="200" height="280" fill="#e8f5e9" stroke="#388e3c" stroke-width="2" rx="5"/>
                        
                        <text x="150" y="80" text-anchor="middle" font-size="14" fill="#333">age</text>
                        <text x="150" y="110" text-anchor="middle" font-size="14" fill="#333">student_name</text>
                        <text x="150" y="140" text-anchor="middle" font-size="14" fill="#333">total_score</text>
                        <text x="150" y="170" text-anchor="middle" font-size="14" fill="#333">is_active</text>
                        <text x="150" y="200" text-anchor="middle" font-size="14" fill="#333">player_1</text>
                        <text x="150" y="230" text-anchor="middle" font-size="14" fill="#333">max_level</text>
                        <text x="150" y="260" text-anchor="middle" font-size="14" fill="#333">_private_data</text>
                        <text x="150" y="290" text-anchor="middle" font-size="14" fill="#333">high_score_2024</text>
                        
                        <!-- Bad Names Column -->
                        <text x="550" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="#d32f2f">❌ Bad Names</text>
                        <rect x="450" y="50" width="200" height="280" fill="#ffebee" stroke="#d32f2f" stroke-width="2" rx="5"/>
                        
                        <text x="550" y="80" text-anchor="middle" font-size="14" fill="#333">1age</text>
                        <text x="550" y="110" text-anchor="middle" font-size="14" fill="#333">student-name</text>
                        <text x="550" y="140" text-anchor="middle" font-size="14" fill="#333">total@score</text>
                        <text x="550" y="170" text-anchor="middle" font-size="14" fill="#333">for</text>
                        <text x="550" y="200" text-anchor="middle" font-size="14" fill="#333">class</text>
                        <text x="550" y="230" text-anchor="middle" font-size="14" fill="#333">my score</text>
                        <text x="550" y="260" text-anchor="middle" font-size="14" fill="#333">123</text>
                        <text x="550" y="290" text-anchor="middle" font-size="14" fill="#333">print</text>
                        
                        <!-- Middle explanation -->
                        <text x="350" y="360" text-anchor="middle" font-size="12" fill="#666">Good names are clear, follow rules, and easy to understand!</text>
                    </svg>
                </div>

                <h3>Common Python Keywords to Avoid:</h3>
                <div class="code-example">
                    <pre><code># These are RESERVED - don't use them as variable names!
# if, else, elif, for, while, break, continue
# def, class, return, True, False, None
# and, or, not, in, is, import, from

# Instead, add something to make them unique:
my_class = "Math"      # Good!
user_input = "Hello"   # Good!
is_true = False        # Good!</code></pre>
                </div>
            `,
            interactiveExample: {
                code: `# Try these variable names - some work, some don't!
# Uncomment (remove #) one at a time to test

student_age = 15       # ✅ This works!
# 1student = "Alex"    # ❌ This will cause an error
# student-name = "Sam" # ❌ This will cause an error
student_name = "Sam"   # ✅ This works!

print("Age:", student_age)
print("Name:", student_name)`,
                explanation: "Try uncommenting the error lines to see what happens!"
            }
        },

        {
            id: "data-types",
            title: "Variable Data Types",
            content: `
                <h2>Variable Data Types 🎨</h2>

                <div class="beginner-tip">
                    <strong>🌈 Cool Fact:</strong> Python automatically figures out what type of data you're storing! 
                    You don't have to tell it - it's smart enough to know!
                </div>

                <p>Variables can store different <strong>types</strong> of data. Here are the main types you'll use:</p>

                <div class="step-by-step">
                    <h3>The Main Data Types:</h3>
                    
                    <h4>1. Integers (int) - Whole Numbers</h4>
                    <p>Numbers without decimal points.</p>
                    <div class="code-example">
                        <pre><code>age = 15
score = 100
year = 2024
temperature = -5</code></pre>
                    </div>

                    <h4>2. Floats (float) - Decimal Numbers</h4>
                    <p>Numbers with decimal points.</p>
                    <div class="code-example">
                        <pre><code>height = 5.6
price = 19.99
temperature = 98.6
pi = 3.14159</code></pre>
                    </div>

                    <h4>3. Strings (str) - Text</h4>
                    <p>Text in quotes (single or double).</p>
                    <div class="code-example">
                        <pre><code>name = "Alex"
message = 'Hello World!'
color = "blue"
address = "123 Main Street"</code></pre>
                    </div>

                    <h4>4. Booleans (bool) - True or False</h4>
                    <p>Only two values: True or False (note the capital letters!).</p>
                    <div class="code-example">
                        <pre><code>is_student = True
has_license = False
game_over = False
is_logged_in = True</code></pre>
                    </div>
                </div>

                <div class="svg-container">
                    <svg viewBox="0 0 700 350" style="max-width: 700px; height: auto;">
                        <!-- Title -->
                        <text x="350" y="25" text-anchor="middle" font-size="18" font-weight="bold" fill="#555">Python Data Types</text>
                        
                        <!-- Integer -->
                        <rect x="50" y="50" width="140" height="120" fill="#e3f2fd" stroke="#1976d2" stroke-width="2" rx="5"/>
                        <text x="120" y="75" text-anchor="middle" font-size="16" font-weight="bold" fill="#1976d2">Integer (int)</text>
                        <text x="120" y="100" text-anchor="middle" font-size="14" fill="#333">Whole numbers</text>
                        <text x="120" y="125" text-anchor="middle" font-size="18" fill="#1976d2">42</text>
                        <text x="120" y="145" text-anchor="middle" font-size="18" fill="#1976d2">-17</text>
                        <text x="120" y="160" text-anchor="middle" font-size="18" fill="#1976d2">1000</text>
                        
                        <!-- Float -->
                        <rect x="230" y="50" width="140" height="120" fill="#f3e5f5" stroke="#7b1fa2" stroke-width="2" rx="5"/>
                        <text x="300" y="75" text-anchor="middle" font-size="16" font-weight="bold" fill="#7b1fa2">Float (float)</text>
                        <text x="300" y="100" text-anchor="middle" font-size="14" fill="#333">Decimals</text>
                        <text x="300" y="125" text-anchor="middle" font-size="18" fill="#7b1fa2">3.14</text>
                        <text x="300" y="145" text-anchor="middle" font-size="18" fill="#7b1fa2">-0.5</text>
                        <text x="300" y="160" text-anchor="middle" font-size="18" fill="#7b1fa2">99.99</text>
                        
                        <!-- String -->
                        <rect x="410" y="50" width="140" height="120" fill="#fff3e0" stroke="#f57c00" stroke-width="2" rx="5"/>
                        <text x="480" y="75" text-anchor="middle" font-size="16" font-weight="bold" fill="#f57c00">String (str)</text>
                        <text x="480" y="100" text-anchor="middle" font-size="14" fill="#333">Text</text>
                        <text x="480" y="125" text-anchor="middle" font-size="16" fill="#f57c00">"Hello"</text>
                        <text x="480" y="145" text-anchor="middle" font-size="16" fill="#f57c00">"Python"</text>
                        <text x="480" y="160" text-anchor="middle" font-size="16" fill="#f57c00">"123"</text>
                        
                        <!-- Boolean -->
                        <rect x="140" y="200" width="140" height="120" fill="#e8f5e9" stroke="#388e3c" stroke-width="2" rx="5"/>
                        <text x="210" y="225" text-anchor="middle" font-size="16" font-weight="bold" fill="#388e3c">Boolean (bool)</text>
                        <text x="210" y="250" text-anchor="middle" font-size="14" fill="#333">True or False</text>
                        <text x="210" y="275" text-anchor="middle" font-size="18" fill="#388e3c">True</text>
                        <text x="210" y="300" text-anchor="middle" font-size="18" fill="#388e3c">False</text>
                        
                        <!-- Example note -->
                        <rect x="320" y="200" width="230" height="120" fill="#fff9c4" stroke="#f9a825" stroke-width="2" rx="5"/>
                        <text x="435" y="225" text-anchor="middle" font-size="14" font-weight="bold" fill="#555">💡 Example Code:</text>
                        <text x="325" y="250" font-size="12" fill="#333">age = 15         # int</text>
                        <text x="325" y="270" font-size="12" fill="#333">height = 5.6     # float</text>
                        <text x="325" y="290" font-size="12" fill="#333">name = "Alex"    # str</text>
                        <text x="325" y="310" font-size="12" fill="#333">is_cool = True   # bool</text>
                    </svg>
                </div>

                <h3>Checking Variable Types</h3>
                <p>You can use the <code>type()</code> function to see what type of data a variable holds:</p>

                <div class="code-example">
                    <pre><code># Create different types of variables
age = 15
height = 5.6
name = "Sarah"
is_student = True

# Check their types
print(type(age))         # Output: &lt;class 'int'&gt;
print(type(height))      # Output: &lt;class 'float'&gt;
print(type(name))        # Output: &lt;class 'str'&gt;
print(type(is_student))  # Output: &lt;class 'bool'&gt;</code></pre>
                </div>

                <h3>Real-World Scenario: Online Shopping Cart</h3>
                <div class="code-example">
                    <pre><code># Different data types for a shopping cart
item_name = "Laptop"           # String - product name
quantity = 2                   # Integer - how many
price_each = 899.99           # Float - price with cents
in_stock = True               # Boolean - availability
discount_percent = 10         # Integer - discount amount

print("Item:", item_name)
print("Quantity:", quantity)
print("Price each: $" + str(price_each))
print("In stock?", in_stock)
print("Discount:", str(discount_percent) + "%")</code></pre>
                </div>
            `,
            interactiveExample: {
                code: `# Create variables with different data types
favorite_number = 7          # Integer
average_grade = 92.5        # Float
school_name = "Lincoln High" # String
has_homework = True         # Boolean

# Check their types
print("Number type:", type(favorite_number))
print("Grade type:", type(average_grade))
print("School type:", type(school_name))
print("Homework type:", type(has_homework))

# Use them
print("\\nMy favorite number is", favorite_number)
print("My average grade is", average_grade)`,
                explanation: "Try changing the values and see how different types work!"
            }
        },

        {
            id: "reassigning-variables",
            title: "Reassigning Variables",
            content: `
                <h2>Reassigning Variables (Changing Values) 🔄</h2>

                <div class="beginner-tip">
                    <strong>💫 Awesome Feature:</strong> Variables aren't permanent! You can change their value 
                    anytime you want. That's why they're called "variables" - they can vary!
                </div>

                <p>Once you create a variable, you can change its value by simply assigning a new value to it:</p>

                <div class="step-by-step">
                    <h3>Step-by-Step: Changing a Variable</h3>
                    <ol>
                        <li><strong>Create the variable</strong> with an initial value</li>
                        <li><strong>Use the variable</strong> (optional)</li>
                        <li><strong>Reassign</strong> by using the same variable name with a new value</li>
                        <li><strong>The old value is gone</strong> - the new value replaces it!</li>
                    </ol>
                </div>

                <div class="code-example">
                    <pre><code># Create a variable
score = 0
print("Starting score:", score)  # Output: Starting score: 0

# Change its value
score = 10
print("New score:", score)       # Output: New score: 10

# Change it again
score = 25
print("Final score:", score)     # Output: Final score: 25</code></pre>
                </div>

                <div class="svg-container">
                    <svg viewBox="0 0 600 300" style="max-width: 600px; height: auto;">
                        <!-- Timeline -->
                        <text x="300" y="25" text-anchor="middle" font-size="18" font-weight="bold" fill="#555">Variable Changes Over Time</text>
                        
                        <!-- Step 1 -->
                        <rect x="50" y="60" width="120" height="80" fill="#e3f2fd" stroke="#1976d2" stroke-width="2" rx="5"/>
                        <text x="110" y="85" text-anchor="middle" font-size="14" font-weight="bold" fill="#1976d2">score</text>
                        <text x="110" y="110" text-anchor="middle" font-size="24" fill="#333">0</text>
                        <text x="110" y="155" text-anchor="middle" font-size="12" fill="#666">score = 0</text>
                        
                        <!-- Arrow 1 -->
                        <text x="190" y="105" font-size="20" fill="#f57c00">→</text>
                        
                        <!-- Step 2 -->
                        <rect x="220" y="60" width="120" height="80" fill="#f3e5f5" stroke="#7b1fa2" stroke-width="2" rx="5"/>
                        <text x="280" y="85" text-anchor="middle" font-size="14" font-weight="bold" fill="#7b1fa2">score</text>
                        <text x="280" y="110" text-anchor="middle" font-size="24" fill="#333">10</text>
                        <text x="280" y="155" text-anchor="middle" font-size="12" fill="#666">score = 10</text>
                        
                        <!-- Arrow 2 -->
                        <text x="360" y="105" font-size="20" fill="#f57c00">→</text>
                        
                        <!-- Step 3 -->
                        <rect x="390" y="60" width="120" height="80" fill="#e8f5e9" stroke="#388e3c" stroke-width="2" rx="5"/>
                        <text x="450" y="85" text-anchor="middle" font-size="14" font-weight="bold" fill="#388e3c">score</text>
                        <text x="450" y="110" text-anchor="middle" font-size="24" fill="#333">25</text>
                        <text x="450" y="155" text-anchor="middle" font-size="12" fill="#666">score = 25</text>
                        
                        <!-- Timeline -->
                        <line x1="50" y1="200" x2="510" y2="200" stroke="#999" stroke-width="2"/>
                        <text x="110" y="220" text-anchor="middle" font-size="11" fill="#666">Start</text>
                        <text x="280" y="220" text-anchor="middle" font-size="11" fill="#666">After game 1</text>
                        <text x="450" y="220" text-anchor="middle" font-size="11" fill="#666">After game 2</text>
                        
                        <!-- Note -->
                        <text x="300" y="260" text-anchor="middle" font-size="14" fill="#d32f2f" font-weight="bold">The old value disappears when you assign a new one!</text>
                    </svg>
                </div>

                <h3>You Can Even Change the Type!</h3>
                <p>Python lets you change not just the value, but also the <strong>type</strong> of data a variable holds:</p>

                <div class="code-example">
                    <pre><code># Start with a number
value = 42
print(value, type(value))     # Output: 42 &lt;class 'int'&gt;

# Change to text
value = "Hello"
print(value, type(value))     # Output: Hello &lt;class 'str'&gt;

# Change to a decimal
value = 3.14
print(value, type(value))     # Output: 3.14 &lt;class 'float'&gt;</code></pre>
                </div>

                <h3>Real-World Scenario: Game Level Progression</h3>
                <div class="code-example">
                    <pre><code># Starting the game
player_level = 1
player_xp = 0
print("Started at level", player_level)

# Player defeats first enemy
player_xp = 100
print("Gained XP! Current XP:", player_xp)

# Player levels up!
player_level = 2
player_xp = 0  # XP resets after level up
print("Leveled up! Now level", player_level)

# After more gameplay
player_level = 3
player_xp = 250
print("Current level:", player_level)
print("Current XP:", player_xp)</code></pre>
                </div>

                <h3>Using Variables in Calculations</h3>
                <p>You can even use the variable's current value to calculate its new value:</p>

                <div class="code-example">
                    <pre><code># Start with a value
count = 5
print("Count:", count)      # Output: Count: 5

# Add to it
count = count + 3
print("Count:", count)      # Output: Count: 8

# Multiply it
count = count * 2
print("Count:", count)      # Output: Count: 16

# This is so common, Python has shortcuts:
count += 5  # Same as: count = count + 5
print("Count:", count)      # Output: Count: 21</code></pre>
                </div>
            `,
            interactiveExample: {
                code: `# Track your daily step count
steps = 0
print("Morning steps:", steps)

# After morning walk
steps = 2500
print("After walk:", steps)

# After lunch walk
steps = steps + 3000  # Add more steps
print("After lunch:", steps)

# After evening run
steps = steps + 5000
print("End of day:", steps)

# Did you reach your goal?
goal = 10000
print("\\nGoal:", goal)
print("Did you reach it?", steps >= goal)`,
                explanation: "Try changing the step counts and see how the total changes!"
            }
        },

        {
            id: "multiple-assignment",
            title: "Multiple Assignment",
            content: `
                <h2>Multiple Assignment (Python Shortcuts!) ⚡</h2>

                <div class="beginner-tip">
                    <strong>🚀 Cool Trick:</strong> Python lets you create multiple variables at once! 
                    This makes your code shorter and easier to read.
                </div>

                <h3>Method 1: Same Value for Multiple Variables</h3>
                <p>You can give the same value to multiple variables in one line:</p>

                <div class="code-example">
                    <pre><code># Instead of this:
x = 0
y = 0
z = 0

# You can write this:
x = y = z = 0

print(x, y, z)  # Output: 0 0 0</code></pre>
                </div>

                <h3>Method 2: Different Values at Once</h3>
                <p>You can create multiple variables with different values in one line:</p>

                <div class="code-example">
                    <pre><code># Instead of this:
name = "Alex"
age = 15
grade = "A"

# You can write this:
name, age, grade = "Alex", 15, "A"

print(name)   # Output: Alex
print(age)    # Output: 15
print(grade)  # Output: A</code></pre>
                </div>

                <div class="svg-container">
                    <svg viewBox="0 0 600 250" style="max-width: 600px; height: auto;">
                        <!-- Title -->
                        <text x="300" y="25" text-anchor="middle" font-size="18" font-weight="bold" fill="#555">Multiple Assignment</text>
                        
                        <!-- Single line -->
                        <rect x="50" y="50" width="500" height="40" fill="#e3f2fd" stroke="#1976d2" stroke-width="2" rx="5"/>
                        <text x="60" y="75" font-size="14" fill="#333">name, age, grade = "Alex", 15, "A"</text>
                        
                        <!-- Arrows pointing down -->
                        <defs>
                            <marker id="arrow-multi" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#666"/>
                            </marker>
                        </defs>
                        
                        <line x1="140" y1="100" x2="140" y2="140" stroke="#666" stroke-width="2" marker-end="url(#arrow-multi)"/>
                        <line x1="300" y1="100" x2="300" y2="140" stroke="#666" stroke-width="2" marker-end="url(#arrow-multi)"/>
                        <line x1="460" y1="100" x2="460" y2="140" stroke="#666" stroke-width="2" marker-end="url(#arrow-multi)"/>
                        
                        <!-- Result boxes -->
                        <rect x="70" y="150" width="140" height="70" fill="#fff3e0" stroke="#f57c00" stroke-width="2" rx="5"/>
                        <text x="140" y="175" text-anchor="middle" font-size="14" font-weight="bold" fill="#f57c00">name</text>
                        <text x="140" y="200" text-anchor="middle" font-size="16" fill="#333">"Alex"</text>
                        
                        <rect x="230" y="150" width="140" height="70" fill="#f3e5f5" stroke="#7b1fa2" stroke-width="2" rx="5"/>
                        <text x="300" y="175" text-anchor="middle" font-size="14" font-weight="bold" fill="#7b1fa2">age</text>
                        <text x="300" y="200" text-anchor="middle" font-size="16" fill="#333">15</text>
                        
                        <rect x="390" y="150" width="140" height="70" fill="#e8f5e9" stroke="#388e3c" stroke-width="2" rx="5"/>
                        <text x="460" y="175" text-anchor="middle" font-size="14" font-weight="bold" fill="#388e3c">grade</text>
                        <text x="460" y="200" text-anchor="middle" font-size="16" fill="#333">"A"</text>
                    </svg>
                </div>

                <h3>Real-World Scenario: Game Coordinates</h3>
                <p>This is super useful for setting up positions in games:</p>

                <div class="code-example">
                    <pre><code># Player starting position
player_x, player_y, player_z = 0, 0, 0
print("Player position:", player_x, player_y, player_z)

# Enemy positions
enemy1_x, enemy1_y = 10, 5
enemy2_x, enemy2_y = -8, 12
enemy3_x, enemy3_y = 15, -3

print("Enemy 1 at:", enemy1_x, enemy1_y)
print("Enemy 2 at:", enemy2_x, enemy2_y)
print("Enemy 3 at:", enemy3_x, enemy3_y)</code></pre>
                </div>

                <h3>Swapping Variables (Super Cool Trick!) 🔄</h3>
                <p>Python makes it easy to swap the values of two variables:</p>

                <div class="code-example">
                    <pre><code># Old way (needs a temporary variable):
a = 5
b = 10
temp = a  # Store a in temp
a = b     # Put b into a
b = temp  # Put temp (old a) into b
print(a, b)  # Output: 10 5

# Python's easy way:
x = 5
y = 10
x, y = y, x  # Swap them!
print(x, y)  # Output: 10 5</code></pre>
                </div>

                <h3>Real-World Scenario: Switching Player Turns</h3>
                <div class="code-example">
                    <pre><code># Two players in a game
current_player = "Player 1"
waiting_player = "Player 2"

print("Current turn:", current_player)

# Switch turns
current_player, waiting_player = waiting_player, current_player

print("Current turn:", current_player)  # Now Player 2's turn

# Switch again
current_player, waiting_player = waiting_player, current_player

print("Current turn:", current_player)  # Back to Player 1</code></pre>
                </div>
            `,
            interactiveExample: {
                code: `# Create RGB color values at once
red, green, blue = 255, 128, 0
print("Color RGB:", red, green, blue)

# Create player stats at once
health, energy, score = 100, 50, 0
print("Health:", health)
print("Energy:", energy)
print("Score:", score)

# Swap two numbers
a = 42
b = 17
print("\\nBefore swap: a =", a, "b =", b)
a, b = b, a
print("After swap: a =", a, "b =", b)`,
                explanation: "Try creating your own multiple assignments!"
            }
        },

        {
            id: "common-errors",
            title: "Common Variable Errors",
            content: `
                <h2>Common Variable Errors (And How to Fix Them!) 🔧</h2>

                <div class="beginner-tip">
                    <strong>😊 Don't Worry:</strong> Everyone makes these mistakes when learning! 
                    Errors are normal - they help you learn what works and what doesn't.
                </div>

                <div class="step-by-step">
                    <h3>Error #1: Using a Variable Before Creating It</h3>
                    
                    <h4>❌ The Mistake:</h4>
                    <div class="code-example">
                        <pre><code>print(username)  # Error! username doesn't exist yet
username = "Alex"</code></pre>
                    </div>
                    <p><strong>Error Message:</strong> <code>NameError: name 'username' is not defined</code></p>

                    <h4>✅ The Fix:</h4>
                    <div class="code-example">
                        <pre><code>username = "Alex"  # Create it first!
print(username)     # Now it works!</code></pre>
                    </div>
                    <p><strong>Rule:</strong> Always create a variable <em>before</em> you use it!</p>
                </div>

                <div class="step-by-step">
                    <h3>Error #2: Misspelling Variable Names</h3>
                    
                    <h4>❌ The Mistake:</h4>
                    <div class="code-example">
                        <pre><code>player_score = 100
print(player_scor)  # Oops! Typo - missing 'e'</code></pre>
                    </div>
                    <p><strong>Error Message:</strong> <code>NameError: name 'player_scor' is not defined</code></p>

                    <h4>✅ The Fix:</h4>
                    <div class="code-example">
                        <pre><code>player_score = 100
print(player_score)  # Spelled correctly!</code></pre>
                    </div>
                    <p><strong>Tip:</strong> Python is case-sensitive! <code>Score</code>, <code>score</code>, and <code>SCORE</code> are different!</p>
                </div>

                <div class="step-by-step">
                    <h3>Error #3: Using Reserved Keywords</h3>
                    
                    <h4>❌ The Mistake:</h4>
                    <div class="code-example">
                        <pre><code>class = "Math"  # Error! 'class' is a Python keyword
for = 5         # Error! 'for' is a Python keyword</code></pre>
                    </div>
                    <p><strong>Error Message:</strong> <code>SyntaxError: invalid syntax</code></p>

                    <h4>✅ The Fix:</h4>
                    <div class="code-example">
                        <pre><code>class_name = "Math"   # Add something to make it unique
my_class = "Math"     # Or use a different name
course = "Math"       # Or use a synonym</code></pre>
                    </div>
                </div>

                <div class="step-by-step">
                    <h3>Error #4: Starting Variable Name with a Number</h3>
                    
                    <h4>❌ The Mistake:</h4>
                    <div class="code-example">
                        <pre><code>1player = "Alex"   # Error! Can't start with number
99score = 100      # Error!</code></pre>
                    </div>
                    <p><strong>Error Message:</strong> <code>SyntaxError: invalid syntax</code></p>

                    <h4>✅ The Fix:</h4>
                    <div class="code-example">
                        <pre><code>player1 = "Alex"    # Number at the end is fine!
player_1 = "Alex"   # Or with underscore
score_99 = 100      # This works too!</code></pre>
                    </div>
                </div>

                <div class="step-by-step">
                    <h3>Error #5: Using Spaces in Variable Names</h3>
                    
                    <h4>❌ The Mistake:</h4>
                    <div class="code-example">
                        <pre><code>player name = "Alex"    # Error! Spaces not allowed
high score = 1000       # Error!</code></pre>
                    </div>
                    <p><strong>Error Message:</strong> <code>SyntaxError: invalid syntax</code></p>

                    <h4>✅ The Fix:</h4>
                    <div class="code-example">
                        <pre><code>player_name = "Alex"    # Use underscore!
high_score = 1000       # Much better!
playerName = "Alex"     # Or camelCase (but underscore is preferred)</code></pre>
                    </div>
                </div>

                <div class="step-by-step">
                    <h3>Error #6: Forgetting Quotes for Strings</h3>
                    
                    <h4>❌ The Mistake:</h4>
                    <div class="code-example">
                        <pre><code>name = Alex        # Error! Python thinks Alex is a variable
message = Hello    # Error!</code></pre>
                    </div>
                    <p><strong>Error Message:</strong> <code>NameError: name 'Alex' is not defined</code></p>

                    <h4>✅ The Fix:</h4>
                    <div class="code-example">
                        <pre><code>name = "Alex"      # Text needs quotes!
message = "Hello"  # Now it's a string!</code></pre>
                    </div>
                    <p><strong>Remember:</strong> Text always needs quotes - single ('') or double ("")!</p>
                </div>

                <h3>Quick Error Checklist:</h3>
                <div class="code-example">
                    <pre><code># When you get an error, check these:
# ✓ Did you create the variable before using it?
# ✓ Did you spell it exactly right?
# ✓ Did you use the correct capitalization?
# ✓ Did you avoid Python keywords?
# ✓ Does your variable name start with a letter or _?
# ✓ Did you use underscores instead of spaces?
# ✓ Did you put quotes around text?</code></pre>
                </div>
            `,
            interactiveExample: {
                code: `# Try fixing these errors!
# Uncomment one at a time and fix them

# Error 1: Variable used before creation
# print(age)
# age = 15

# Fix: Move age = 15 before print(age)
age = 15
print(age)

# Error 2: Misspelled variable
score = 100
# print(scor)  # Typo!
print(score)  # Fixed!

# Error 3: Forgetting quotes
# name = Alex  # Should be "Alex"
name = "Alex"
print(name)`,
                explanation: "Practice identifying and fixing common errors!"
            }
        }
    ],

    practiceExercises: [
        {
            id: "exercise-1",
            title: "Exercise 1: Create Your Profile",
            difficulty: "Easy",
            description: "Create variables to store your personal information.",
            instructions: `
                <p>Create variables for the following information about yourself:</p>
                <ol>
                    <li>Your first name (string)</li>
                    <li>Your age (integer)</li>
                    <li>Your height in feet (float, like 5.5)</li>
                    <li>Whether you like pizza (boolean, True or False)</li>
                </ol>
                <p>Then print each variable with a descriptive message.</p>
            `,
            starterCode: `# Create your profile variables here
first_name = 
age = 
height = 
likes_pizza = 

# Print your profile
print("Name:", first_name)
print("Age:", age)
print("Height:", height, "feet")
print("Likes pizza:", likes_pizza)`,
            solution: `# Create your profile variables
first_name = "Alex"
age = 15
height = 5.6
likes_pizza = True

# Print your profile
print("Name:", first_name)
print("Age:", age)
print("Height:", height, "feet")
print("Likes pizza:", likes_pizza)`,
            explanation: "This exercise practices creating variables with different data types and printing them with descriptive messages."
        },
        {
            id: "exercise-2",
            title: "Exercise 2: Calculate a Total",
            difficulty: "Easy",
            description: "Use variables to calculate a shopping total.",
            instructions: `
                <p>You're buying items at a store. Create variables for:</p>
                <ol>
                    <li>Item name (string)</li>
                    <li>Price per item (float)</li>
                    <li>Quantity (integer)</li>
                    <li>Calculate the total cost</li>
                    <li>Print a receipt</li>
                </ol>
            `,
            starterCode: `# Store information
item_name = 
price_per_item = 
quantity = 

# Calculate total


# Print receipt
print("Item:", item_name)
print("Price:", price_per_item)
print("Quantity:", quantity)
print("Total: $" + str(total))`,
            solution: `# Store information
item_name = "Notebook"
price_per_item = 3.99
quantity = 5

# Calculate total
total = price_per_item * quantity

# Print receipt
print("Item:", item_name)
print("Price:", price_per_item)
print("Quantity:", quantity)
print("Total: $" + str(total))`,
            explanation: "This exercise shows how to use variables in calculations and demonstrates why variables are useful for storing and reusing values."
        },
        {
            id: "exercise-3",
            title: "Exercise 3: Update Game Stats",
            difficulty: "Medium",
            description: "Practice reassigning variables to track game progress.",
            instructions: `
                <p>Track a player's progress through a game:</p>
                <ol>
                    <li>Start with 0 score and level 1</li>
                    <li>Player completes level 1, gains 100 points</li>
                    <li>Player levels up to level 2, gains 150 more points</li>
                    <li>Print the final stats</li>
                </ol>
            `,
            starterCode: `# Starting stats
score = 0
level = 1
print("Starting - Level:", level, "Score:", score)

# Complete level 1


# Level up


# Print final stats
`,
            solution: `# Starting stats
score = 0
level = 1
print("Starting - Level:", level, "Score:", score)

# Complete level 1
score = score + 100
print("After level 1 - Level:", level, "Score:", score)

# Level up
level = 2
score = score + 150
print("After level 2 - Level:", level, "Score:", score)

# Print final stats
print("\\nFinal Stats:")
print("Level:", level)
print("Score:", score)`,
            explanation: "This exercise demonstrates reassigning variables and using their current values to calculate new values."
        },
        {
            id: "exercise-4",
            title: "Exercise 4: Multiple Assignment Practice",
            difficulty: "Medium",
            description: "Use Python's multiple assignment feature.",
            instructions: `
                <p>Create variables using multiple assignment:</p>
                <ol>
                    <li>Create three color values (red, green, blue) at once, all set to 0</li>
                    <li>Create three player names in one line: "Alice", "Bob", "Charlie"</li>
                    <li>Swap two variables (your choice!)</li>
                </ol>
            `,
            starterCode: `# Set all colors to 0 at once


# Create three player names at once


# Swap two values
a = 10
b = 20


# Print results
print("Colors:", red, green, blue)
print("Players:", player1, player2, player3)
print("After swap: a =", a, "b =", b)`,
            solution: `# Set all colors to 0 at once
red = green = blue = 0

# Create three player names at once
player1, player2, player3 = "Alice", "Bob", "Charlie"

# Swap two values
a = 10
b = 20
print("Before swap: a =", a, "b =", b)
a, b = b, a

# Print results
print("Colors:", red, green, blue)
print("Players:", player1, player2, player3)
print("After swap: a =", a, "b =", b)`,
            explanation: "This exercise practices Python's convenient multiple assignment syntax for creating several variables at once or swapping values."
        },
        {
            id: "exercise-5",
            title: "Exercise 5: Fix the Errors!",
            difficulty: "Medium",
            description: "Find and fix variable errors in the code.",
            instructions: `
                <p>The code below has several errors. Find and fix them all:</p>
                <ol>
                    <li>A variable used before being created</li>
                    <li>A misspelled variable name</li>
                    <li>A variable name with a space</li>
                    <li>Text without quotes</li>
                </ol>
            `,
            starterCode: `# This code has errors - fix them!

# Error 1: Using before creating
print("Score:", total_score)
total_score = 100

# Error 2: Misspelling
player_name = "Alex"
print("Player:", player_nam)

# Error 3: Space in name
high score = 500
print("High score:", high score)

# Error 4: Missing quotes
city = New York
print("City:", city)`,
            solution: `# Fixed code!

# Fix 1: Create before using
total_score = 100
print("Score:", total_score)

# Fix 2: Correct spelling
player_name = "Alex"
print("Player:", player_name)

# Fix 3: Use underscore instead of space
high_score = 500
print("High score:", high_score)

# Fix 4: Add quotes for text
city = "New York"
print("City:", city)`,
            explanation: "This exercise helps you recognize and fix common variable errors that beginners often make."
        },
        {
            id: "exercise-6",
            title: "Exercise 6: Complete Game Character",
            difficulty: "Hard",
            description: "Create a complete character system with multiple variables.",
            instructions: `
                <p>Create a character for an RPG game with:</p>
                <ol>
                    <li>Name, level, health, mana (all with appropriate data types)</li>
                    <li>Three different abilities (strength, intelligence, agility)</li>
                    <li>Print a formatted character sheet</li>
                    <li>Simulate taking damage (reduce health)</li>
                    <li>Level up the character (increase level, reset health/mana)</li>
                </ol>
            `,
            starterCode: `# Create character stats


# Print initial character sheet
print("=== CHARACTER SHEET ===")


# Take damage


# Level up


# Print updated character sheet
print("\\n=== AFTER LEVEL UP ===")
`,
            solution: `# Create character stats
char_name = "Warrior"
level = 1
health = 100
mana = 50
strength = 15
intelligence = 10
agility = 12

# Print initial character sheet
print("=== CHARACTER SHEET ===")
print("Name:", char_name)
print("Level:", level)
print("Health:", health)
print("Mana:", mana)
print("Strength:", strength)
print("Intelligence:", intelligence)
print("Agility:", agility)

# Take damage
print("\\nTaking 30 damage!")
health = health - 30
print("Health is now:", health)

# Level up
print("\\nLevel up!")
level = level + 1
health = 100  # Restore health
mana = 60     # Increase max mana
strength = strength + 2
agility = agility + 1

# Print updated character sheet
print("\\n=== AFTER LEVEL UP ===")
print("Name:", char_name)
print("Level:", level)
print("Health:", health)
print("Mana:", mana)
print("Strength:", strength)
print("Intelligence:", intelligence)
print("Agility:", agility)`,
            explanation: "This comprehensive exercise combines all the variable concepts: creation, multiple data types, reassignment, and calculations."
        }
    ],

    summary: `
        <h2>What You've Learned! 🎉</h2>
        
        <div class="beginner-tip">
            <strong>🌟 Congratulations!</strong> You now understand one of the most important concepts in programming - variables!
        </div>

        <h3>Key Takeaways:</h3>
        <div class="step-by-step">
            <ol>
                <li><strong>Variables are containers</strong> that store data values</li>
                <li><strong>Creating variables</strong> is simple: <code>name = value</code></li>
                <li><strong>Naming rules matter:</strong>
                    <ul>
                        <li>Start with letter or underscore</li>
                        <li>Use only letters, numbers, underscores</li>
                        <li>Case-sensitive</li>
                        <li>Avoid Python keywords</li>
                    </ul>
                </li>
                <li><strong>Four main data types:</strong>
                    <ul>
                        <li>Integers (int) - whole numbers</li>
                        <li>Floats (float) - decimal numbers</li>
                        <li>Strings (str) - text in quotes</li>
                        <li>Booleans (bool) - True or False</li>
                    </ul>
                </li>
                <li><strong>Variables can change</strong> - reassign them anytime!</li>
                <li><strong>Python shortcuts exist</strong> for creating multiple variables</li>
                <li><strong>Common errors are normal</strong> - learn from them!</li>
            </ol>
        </div>

        <h3>Why Variables Matter:</h3>
        <p>Variables make your code:</p>
        <ul>
            <li>✅ <strong>Easier to read</strong> - names explain what data means</li>
            <li>✅ <strong>Easier to change</strong> - update one variable instead of many numbers</li>
            <li>✅ <strong>More powerful</strong> - use values in calculations and decisions</li>
            <li>✅ <strong>Reusable</strong> - use the same value many times</li>
        </ul>

        <h3>Next Steps:</h3>
        <p>Now that you understand variables, you're ready to learn about:</p>
        <ul>
            <li>📊 <strong>Data Types in detail</strong> - strings, numbers, lists, and more</li>
            <li>🔢 <strong>Operations</strong> - math with variables</li>
            <li>❓ <strong>Conditionals</strong> - making decisions with variables</li>
            <li>🔁 <strong>Loops</strong> - repeating actions with variables</li>
        </ul>

        <div class="beginner-tip" style="background-color: #e8f5e9;">
            <strong>💪 Keep Practicing!</strong> The best way to master variables is to use them. 
            Try creating variables for everything - your daily schedule, favorite things, game scores, 
            shopping lists, and more!
        </div>
    `
};

// Export for use in your platform
if (typeof module !== 'undefined' && module.exports) {
    module.exports = pythonVariables;
}