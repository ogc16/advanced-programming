/* ==========================================================================
   Application Programming II -- Course content
   Reference language for code samples: Java
   ========================================================================== */

const COURSE = {
  title: "Application Programming II",
  tagline:
    "A structured, self-paced course on object-oriented and applied programming. Ten lessons, each ending with a 10-question check for understanding.",
  code: "Java",
};

const LESSONS = [
  /* ====================================================================== */
  {
    id: 1,
    title: "Introduction to Object-Oriented Programming",
    summary:
      "Why OOP exists, the difference between a class and an object, and the four pillars that organise the rest of this course.",
    duration: "25 min",
    level: "Foundation",
    goals: [
      "Explain what a programming paradigm is and where OOP fits.",
      "Distinguish between a class (blueprint) and an object (instance).",
      "Name and describe the four pillars of OOP.",
      "Identify objects, attributes and behaviours in a problem statement.",
    ],
    sections: [
      {
        type: "h",
        text: "What is a programming paradigm?",
      },
      {
        type: "p",
        text: "A programming paradigm is a style or way of organising the logic of a program. Procedural programming organises code around procedures and data separately. Object-oriented programming (OOP) organises code around objects -- self-contained units that bundle data together with the operations that act on that data.",
      },
      {
        type: "p",
        text: "Application Programming II builds on the fundamentals you already know (variables, control flow, methods, arrays) and introduces the tools that let large programs stay organised: classes, inheritance, polymorphism, exceptions, collections and concurrency.",
      },
      {
        type: "h",
        text: "Classes and objects",
      },
      {
        type: "p",
        text: "A class is a blueprint. It describes what data an object holds (attributes, also called fields) and what it can do (methods, also called behaviours). An object is a concrete instance created from that blueprint. One class can produce thousands of objects.",
      },
      {
        type: "code",
        text: `// Class: the blueprint
class Student {
    String name;
    int year;

    void introduce() {
        System.out.println("Hi, I am " + name + " in year " + year);
    }
}

// Objects: concrete instances of the blueprint
Student a = new Student();
a.name = "Amina";
a.year = 2;
a.introduce();   // Hi, I am Amina in year 2`,
      },
      {
        type: "callout",
        variant: "tip",
        text: "A useful mental model: the class is the cookie cutter, the object is the cookie. You can cut many cookies from one cutter, and each cookie can be decorated differently.",
      },
      {
        type: "h",
        text: "The four pillars of OOP",
      },
      {
        type: "list",
        items: [
          "Encapsulation -- bundling data and the methods that operate on it, and restricting direct access to internal state.",
          "Inheritance -- creating new classes that reuse and extend the behaviour of existing ones.",
          "Polymorphism -- allowing one interface to represent different underlying forms.",
          "Abstraction -- exposing essential features while hiding the complex details.",
        ],
      },
      {
        type: "p",
        text: "Each pillar gets its own lesson. For now, recognise that they are not separate topics; they are four angles on the same central idea: designing software as a community of collaborating objects.",
      },
      {
        type: "h",
        text: "Why it matters",
      },
      {
        type: "list",
        items: [
          "Modularity -- code is split into small, understandable units.",
          "Reusability -- well-designed classes can be reused across projects.",
          "Maintainability -- a change in one class has limited ripple effect.",
          "Modelling -- objects map naturally onto real-world entities.",
        ],
      },
      {
        type: "callout",
        text: "Modelling exercise: in a hospital system, list five objects. For each, write one attribute and one behaviour. Notice that nouns become classes and verbs become methods.",
      },
    ],
    quiz: [
      {
        q: "What is a class, most precisely?",
        options: [
          "A concrete object created at runtime",
          "A blueprint that defines the attributes and methods of objects",
          "A function that returns data",
          "A file that stores program output",
        ],
        answer: 1,
        explain:
          "A class is a template/blueprint. Objects are instances created from the class.",
      },
      {
        q: "Which term describes a specific instance created from a class?",
        options: ["Method", "Object", "Package", "Parameter"],
        answer: 1,
        explain:
          "An object is a concrete instance, with its own copy of the instance data.",
      },
      {
        q: "Which of the following is NOT one of the four pillars of OOP?",
        options: ["Encapsulation", "Inheritance", "Compilation", "Polymorphism"],
        answer: 2,
        explain:
          "Compilation is a language processing step, not an OOP design pillar. The four pillars are encapsulation, inheritance, polymorphism and abstraction.",
      },
      {
        q: "Bundling data with the methods that operate on it is called:",
        options: ["Encapsulation", "Recursion", "Serialization", "Iteration"],
        answer: 0,
        explain:
          "Encapsulation keeps data and behaviour together and controls access to internal state.",
      },
      {
        q: "In `Student a = new Student();`, what does `new` do?",
        options: [
          "Declares the type of the variable",
          "Creates a new object instance in memory",
          "Deletes an old object",
          "Makes the variable static",
        ],
        answer: 1,
        explain:
          "`new` allocates memory and constructs a fresh instance of the class.",
      },
      {
        q: "Historically, organising a program as a sequence of step-by-step procedures is called:",
        options: [
          "Object-oriented programming",
          "Functional programming only",
          "Procedural programming",
          "Declarative programming",
        ],
        answer: 2,
        explain:
          "Procedural programming structures code around procedures/functions and data, in contrast to OOP's objects.",
      },
      {
        q: "Attributes of a class are also commonly called:",
        options: ["Fields", "Loops", "Branches", "Imports"],
        answer: 0,
        explain:
          "Attributes/fields hold an object's data. Methods describe its behaviour.",
      },
      {
        q: "Which statement about classes and objects is correct?",
        options: [
          "Many classes can be created from one object",
          "One class can create many objects",
          "A class and an object are exactly the same thing",
          "Objects must be declared before their class exists",
        ],
        answer: 1,
        explain:
          "The relationship is one class to many objects, like one blueprint to many buildings.",
      },
      {
        q: "Exposing only essential features while hiding internal complexity is:",
        options: ["Abstraction", "Overloading", "Casting", "Iteration"],
        answer: 0,
        explain:
          "Abstraction focuses on what something does, hiding how it does it.",
      },
      {
        q: "Which is a realistic benefit of modular object-oriented design?",
        options: [
          "It guarantees the program never has bugs",
          "Changes tend to be localised to a few classes",
          "It removes the need to test the code",
          "It makes all programs run faster than procedural code",
        ],
        answer: 1,
        explain:
          "Good encapsulation and modularity limit the ripple effect of changes, improving maintainability.",
      },
    ],
  },

  /* ====================================================================== */
  {
    id: 2,
    title: "Classes and Objects in Practice",
    summary:
      "Constructors, `this`, static versus instance members, and how objects are created and initialised.",
    duration: "30 min",
    level: "Foundation",
    goals: [
      "Write a class with fields, constructors and methods.",
      "Use `this` to distinguish parameters from fields.",
      "Explain the difference between static and instance members.",
      "Trace the lifecycle of an object from creation to garbage collection.",
    ],
    sections: [
      { type: "h", text: "Anatomy of a class" },
      {
        type: "p",
        text: "A well-formed class has three parts: fields (state), constructors (initialisation) and methods (behaviour). Constructors share the name of the class and have no return type.",
      },
      {
        type: "code",
        text: `public class BankAccount {
    private String owner;     // field
    private double balance;   // field

    // Constructor -- initialises a new object
    public BankAccount(String owner, double opening) {
        this.owner = owner;
        this.balance = opening;
    }

    // Method -- behaviour
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public double getBalance() {
        return balance;
    }
}`,
      },
      { type: "h", text: "The `this` keyword" },
      {
        type: "p",
        text: "When a constructor parameter has the same name as a field, `this` refers to the current object, so `this.balance` is the field while `balance` is the parameter. `this` also lets one constructor call another.",
      },
      {
        type: "code",
        text: `public BankAccount() {
    this("Unknown", 0.0);   // calls the two-argument constructor
}`,
      },
      { type: "h", text: "Static vs instance members" },
      {
        type: "p",
        text: "Instance members belong to each object and get their own copy of the data. Static members belong to the class itself and are shared by all instances.",
      },
      {
        type: "code",
        text: `public class Counter {
    static int totalCreated = 0;  // shared by all objects
    int id;                       // unique per object

    public Counter() {
        totalCreated++;
        id = totalCreated;
    }
}

Counter c1 = new Counter();
Counter c2 = new Counter();
System.out.println(Counter.totalCreated); // 2
System.out.println(c1.id + ", " + c2.id); // 1, 2`,
      },
      {
        type: "callout",
        variant: "warn",
        text: "Static members cannot directly access instance fields because they do not belong to any particular object.",
      },
      { type: "h", text: "Object lifecycle" },
      {
        type: "list",
        items: [
          "Declaration -- a reference variable of the class type is declared.",
          "Instantiation -- `new` allocates memory and runs a constructor.",
          "Usage -- methods are called on the object through its reference.",
          "Garbage collection -- when no references remain, memory is reclaimed automatically.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Overloaded constructors let you create objects with different amounts of initial data while keeping one class.",
      },
    ],
    quiz: [
      {
        q: "Which of these is a valid constructor for a class named `Car`?",
        options: ["public void Car()", "public Car()", "public static Car()", "Car init()"],
        answer: 1,
        explain:
          "A constructor has the class name and no return type -- not even void.",
      },
      {
        q: "What does `this` refer to inside an instance method?",
        options: [
          "The superclass",
          "The current object",
          "The class itself",
          "The previous object created",
        ],
        answer: 1,
        explain:
          "`this` is a reference to the current object, used to access its fields and methods.",
      },
      {
        q: "A static field is best described as:",
        options: [
          "Stored once and shared by all instances of the class",
          "Copied into every object",
          "Only usable inside constructors",
          "Automatically private",
        ],
        answer: 0,
        explain:
          "Static members belong to the class, so there is a single shared copy.",
      },
      {
        q: "Calling one constructor from another uses:",
        options: ["super()", "this()", "new this()", "static()"],
        answer: 1,
        explain:
          "`this(...)` invokes another constructor of the same class and must be the first statement.",
      },
      {
        q: "What is the default value of an uninitialised `int` instance field?",
        options: ["null", "0", "undefined", "1"],
        answer: 1,
        explain:
          "Numeric primitive fields default to 0; object references default to null.",
      },
      {
        q: "Which statement about constructors is TRUE?",
        options: [
          "They can be inherited and overridden",
          "They return the new object explicitly with `return`",
          "If you define none, the compiler supplies a no-argument one",
          "They must always take at least one parameter",
        ],
        answer: 2,
        explain:
          "A default no-argument constructor is provided only if you declare no constructors yourself.",
      },
      {
        q: "When is memory for an object reclaimed?",
        options: [
          "Immediately when it is created",
          "When the program exits only",
          "When no reachable references remain (garbage collection)",
          "When you call `delete`",
        ],
        answer: 2,
        explain:
          "Java reclaims memory automatically once an object is unreachable.",
      },
      {
        q: "Inside a static method, why can't you use `this`?",
        options: [
          "Static methods cannot be called",
          "There is no particular instance associated with the class",
          "`this` is only for constructors",
          "It is allowed but discouraged",
        ],
        answer: 1,
        explain:
          "Static methods belong to the class, not an instance, so there is no current object.",
      },
      {
        q: "Two constructor overloads differ by:",
        options: [
          "Their return type",
          "Their parameter list",
          "The `static` keyword",
          "Their name",
        ],
        answer: 1,
        explain:
          "Overloading is distinguished by parameter number, type or order.",
      },
      {
        q: "Given `Counter` with `static int totalCreated`, after `new Counter()` three times, `Counter.totalCreated` is:",
        options: ["0", "1", "3", "It cannot be read"],
        answer: 2,
        explain:
          "The constructor increments the shared static field once per instantiation, giving 3.",
      },
    ],
  },

  /* ====================================================================== */
  {
    id: 3,
    title: "Encapsulation and Access Control",
    summary:
      "Controlling access with access modifiers, designing robust getters and setters, and building immutable objects.",
    duration: "28 min",
    level: "Core",
    goals: [
      "Use private, public, protected and default access correctly.",
      "Refactor public fields into encapsulated properties.",
      "Add validation inside setters to protect invariants.",
      "Explain how to build an immutable class.",
    ],
    sections: [
      { type: "h", text: "Why hide data?" },
      {
        type: "p",
        text: "If any part of a program can freely change an object's fields, invariants -- rules that must always hold -- can be violated. Encapsulation protects state by making fields private and exposing controlled methods.",
      },
      {
        type: "code",
        text: `public class Temperature {
    private double celsius;   // hidden

    public double getCelsius() {
        return celsius;
    }

    public void setCelsius(double value) {
        if (value < -273.15) {
            throw new IllegalArgumentException("Below absolute zero");
        }
        this.celsius = value;
    }
}`,
      },
      {
        type: "callout",
        text: "The setter enforces the invariant that temperature cannot fall below absolute zero. Callers cannot bypass it because the field is private.",
      },
      { type: "h", text: "Access modifiers" },
      {
        type: "list",
        items: [
          "private -- visible only within the same class. Default choice for fields.",
          "default (package-private) -- visible to classes in the same package.",
          "protected -- visible to the same package and subclasses.",
          "public -- visible to everyone. Use for the class's intended API.",
        ],
      },
      {
        type: "code",
        text: `public class Widget {
    private int secret;          // only this class
    int packageOnly;             // same package
    protected int forSubclasses; // package + subclasses
    public int open;             // everyone
}`,
      },
      { type: "h", text: "Getters and setters" },
      {
        type: "p",
        text: "Getters expose values for reading; setters control how values change. Not every field needs a setter. If a value should never change after construction, omit the setter.",
      },
      {
        type: "p",
        text: "Also be careful about returning internal mutable objects from a getter -- callers could mutate the object without going through your validation.",
      },
      { type: "h", text: "Immutable objects" },
      {
        type: "p",
        text: "An immutable object cannot change after it is created. This makes it inherently thread-safe and easier to reason about. To build one: make the class final, all fields private and final, provide no setters, and defensively copy mutable inputs.",
      },
      {
        type: "code",
        text: `public final class Money {
    private final String currency;
    private final long cents;

    public Money(String currency, long cents) {
        this.currency = currency;
        this.cents = cents;
    }

    public Money plus(Money other) {
        return new Money(currency, cents + other.cents);
    }
}`,
      },
      {
        type: "callout",
        variant: "tip",
        text: "`Money.plus` returns a new object instead of mutating the current one -- a hallmark of immutable design.",
      },
    ],
    quiz: [
      {
        q: "Which access modifier restricts a member to its own class only?",
        options: ["public", "protected", "private", "static"],
        answer: 2,
        explain: "`private` gives the tightest access: same class only.",
      },
      {
        q: "The primary purpose of encapsulation is to:",
        options: [
          "Make code shorter",
          "Protect an object's internal state and invariants",
          "Increase the number of public methods",
          "Avoid using constructors",
        ],
        answer: 1,
        explain:
          "Encapsulation hides internal state and controls modification, protecting invariants.",
      },
      {
        q: "A getter that returns an internal `ArrayList` field is risky because:",
        options: [
          "Getter methods cannot return collections",
          "The caller can mutate the internal list directly",
          "It makes the field static",
          "It breaks the constructor",
        ],
        answer: 1,
        explain:
          "Returning the live reference lets callers bypass encapsulation. Return a copy or an unmodifiable view.",
      },
      {
        q: "Which is NOT a requirement for an immutable class?",
        options: [
          "Fields are private and final",
          "No setter methods",
          "The class is declared final",
          "All methods are declared static",
        ],
        answer: 3,
        explain:
          "Immutability comes from final fields and no mutation; methods do not need to be static.",
      },
      {
        q: "Access level order from most restrictive to least restrictive is:",
        options: [
          "private, protected, default, public",
          "private, default, protected, public",
          "public, protected, default, private",
          "default, private, protected, public",
        ],
        answer: 1,
        explain:
          "private ⊂ default (package) ⊂ protected ⊂ public in terms of visibility.",
      },
      {
        q: "A setter that checks `if (value > 0)` before assigning is enforcing:",
        options: ["Polymorphism", "An invariant", "Inheritance", "Recursion"],
        answer: 1,
        explain:
          "The check guarantees a rule that must always hold for the object, an invariant.",
      },
      {
        q: "Which member would normally be declared `public`?",
        options: [
          "A helper method used only inside the class",
          "The internal balance field of a bank account",
          "The method that forms the class's usable API",
          "A cached temporary value",
        ],
        answer: 2,
        explain:
          "Public is reserved for the class's intended interface; internals stay private.",
      },
      {
        q: "`protected` members are accessible to:",
        options: [
          "Only the same class",
          "The same package and subclasses",
          "Any class in any package",
          "Only static methods",
        ],
        answer: 1,
        explain:
          "Protected grants package access plus access from subclasses.",
      },
      {
        q: "Why can immutable objects be shared safely between threads?",
        options: [
          "They are stored in static memory",
          "Their state cannot change once created",
          "They use more memory",
          "They cannot be copied",
        ],
        answer: 1,
        explain:
          "Without mutation there is no data race, so sharing is safe without synchronisation.",
      },
      {
        q: "Defensive copying of a mutable constructor argument means:",
        options: [
          "Storing the reference directly",
          "Copying the incoming data so external changes cannot affect the object",
          "Making the parameter static",
          "Deleting the parameter after use",
        ],
        answer: 1,
        explain:
          "Copying protects internal state from being changed through the caller's reference.",
      },
    ],
  },

  /* ====================================================================== */
  {
    id: 4,
    title: "Inheritance",
    summary:
      "Reusing behaviour through `extends`, constructor chaining with `super`, overriding, and the `Object` root class.",
    duration: "32 min",
    level: "Core",
    goals: [
      "Create a subclass with `extends` and reuse superclass members.",
      "Chain constructors using `super(...)`.",
      "Override methods and understand the IS-A relationship.",
      "Know what `final` prevents and what `Object` provides.",
    ],
    sections: [
      { type: "h", text: "The IS-A relationship" },
      {
        type: "p",
        text: "Inheritance expresses an IS-A relationship: a SavingsAccount IS-A BankAccount. The subclass automatically gains the accessible fields and methods of the superclass and can add or refine behaviour.",
      },
      {
        type: "code",
        text: `class Animal {
    protected String name;

    Animal(String name) {
        this.name = name;
    }

    void speak() {
        System.out.println(name + " makes a sound");
    }
}

class Dog extends Animal {
    Dog(String name) {
        super(name);          // call superclass constructor first
    }

    @Override
    void speak() {
        System.out.println(name + " barks");
    }
}`,
      },
      { type: "h", text: "Constructor chaining with `super`" },
      {
        type: "p",
        text: "Constructors are not inherited. When a subclass constructor runs, it must eventually call a superclass constructor -- explicitly with `super(...)` or implicitly with the no-argument one. The `super(...)` call must be the first statement.",
      },
      {
        type: "callout",
        variant: "warn",
        text: "If the superclass has no no-argument constructor and the subclass does not call `super(...)` explicitly, the code will not compile.",
      },
      { type: "h", text: "Overriding" },
      {
        type: "p",
        text: "Overriding replaces a superclass method with a subclass version that has the same signature. The `@Override` annotation is optional but catches mistakes at compile time.",
      },
      {
        type: "list",
        items: [
          "Same name, same parameters, compatible return type.",
          "Cannot reduce visibility (a public method cannot become private).",
          "Cannot override a `final` or `static` method.",
        ],
      },
      { type: "h", text: "The `Object` class and `final`" },
      {
        type: "p",
        text: "Every class implicitly extends `Object`, which provides methods such as `toString()`, `equals()` and `hashCode()`. Overriding `toString()` is a common, useful practice when debugging.",
      },
      {
        type: "code",
        text: `@Override
public String toString() {
    return "Dog[" + name + "]";
}`,
      },
      {
        type: "p",
        text: "A class marked `final` cannot be extended; a method marked `final` cannot be overridden; a `final` field can be assigned only once. Use `final` to lock down parts of a design.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Prefer composition (a class HAS-A other object) over deep inheritance chains. Deep hierarchies become fragile and hard to change.",
      },
    ],
    quiz: [
      {
        q: "Which keyword creates a subclass in Java?",
        options: ["implements", "extends", "inherits", "derives"],
        answer: 1,
        explain: "A class extends another class with the `extends` keyword.",
      },
      {
        q: "Inheritance models which kind of relationship?",
        options: ["HAS-A", "IS-A", "USES-A", "PART-OF"],
        answer: 1,
        explain: "A subclass IS-A(n) superclass. HAS-A is composition.",
      },
      {
        q: "What must be the first statement in a subclass constructor if it calls the superclass constructor?",
        options: ["this()", "super()", "return", "static"],
        answer: 1,
        explain:
          "`super(...)` must appear first. Java inserts an implicit `super()` if you do not write one.",
      },
      {
        q: "Which method cannot be overridden?",
        options: ["A public instance method", "A final method", "An abstract method", "A protected method"],
        answer: 1,
        explain: "`final` explicitly forbids overriding.",
      },
      {
        q: "The root class of every class in Java is:",
        options: ["Class", "Main", "Object", "Base"],
        answer: 2,
        explain:
          "All classes implicitly extend `java.lang.Object`, inheriting toString, equals and hashCode.",
      },
      {
        q: "Overriding a method requires:",
        options: [
          "The same name but different parameters",
          "The same name and the same parameter list",
          "A different return type always",
          "The `static` keyword",
        ],
        answer: 1,
        explain:
          "Overriding is same name + same parameters; different parameters would be overloading.",
      },
      {
        q: "A subclass method may NOT:",
        options: [
          "Increase the visibility of the overridden method",
          "Reduce the visibility of the overridden method",
          "Add new methods",
          "Add new fields",
        ],
        answer: 1,
        explain:
          "You cannot make an overridden method more restrictive than the original.",
      },
      {
        q: "Which BEST describes composition as an alternative to inheritance?",
        options: [
          "A class inherits from two parents",
          "A class holds a reference to another object and delegates to it",
          "A class overrides the Object class",
          "A class uses only static methods",
        ],
        answer: 1,
        explain:
          "Composition builds functionality by HAS-A references and delegation, often more flexible than inheritance.",
      },
      {
        q: "What does a `final` class prevent?",
        options: [
          "Creating objects of the class",
          "Extending the class",
          "Calling its methods",
          "Declaring fields in it",
        ],
        answer: 1,
        explain: "A final class cannot be subclassed.",
      },
      {
        q: "If `Dog extends Animal` and both define `speak()`, `Animal a = new Dog(\"Rex\"); a.speak();` prints the sound that:",
        options: [
          "Animal defines",
          "Dog defines",
          "Neither defines",
          "The compiler chooses randomly",
        ],
        answer: 1,
        explain:
          "Runtime polymorphism dispatches to the actual object type, Dog's version.",
      },
    ],
  },

  /* ====================================================================== */
  {
    id: 5,
    title: "Polymorphism",
    summary:
      "Compile-time overloading versus runtime overriding, dynamic dispatch, upcasting and type checks.",
    duration: "30 min",
    level: "Core",
    goals: [
      "Distinguish overloading from overriding.",
      "Explain dynamic method dispatch.",
      "Use upcasting and call overridden methods through a superclass reference.",
      "Apply `instanceof` and pattern matching safely.",
    ],
    sections: [
      { type: "h", text: "One name, many forms" },
      {
        type: "p",
        text: "Polymorphism means the same method name can behave differently depending on the object that receives the call. Java supports two forms: compile-time (overloading) and runtime (overriding).",
      },
      { type: "h", text: "Compile-time polymorphism -- overloading" },
      {
        type: "p",
        text: "Overloading means several methods in the same class share a name but differ in parameters. The compiler chooses the right one based on the arguments.",
      },
      {
        type: "code",
        text: `class Printer {
    void print(int value)    { System.out.println("int: " + value); }
    void print(String value) { System.out.println("str: " + value); }
    void print(int a, int b) { System.out.println("two: " + a + "," + b); }
}`,
      },
      { type: "h", text: "Runtime polymorphism -- overriding" },
      {
        type: "p",
        text: "When a subclass overrides a method, a call through a superclass reference is resolved at runtime based on the actual object type. This is dynamic dispatch, and it is the heart of flexible designs.",
      },
      {
        type: "code",
        text: `Animal a = new Dog("Rex");  // upcast
a.speak();                  // dynamic dispatch -> Dog.speak()

Animal b = new Cat("Mia");
b.speak();                  // -> Cat.speak()

// Process many animals uniformly
for (Animal animal : List.of(a, b)) {
    animal.speak();
}`,
      },
      {
        type: "callout",
        text: "The variable's declared type decides what methods you may call; the object's actual type decides which version runs.",
      },
      { type: "h", text: "Upcasting, downcasting and `instanceof`" },
      {
        type: "p",
        text: "Upcasting (subclass to superclass) is always safe and automatic. Downcasting (superclass to subclass) requires an explicit cast and may fail at runtime if the object is not actually that type.",
      },
      {
        type: "code",
        text: `Animal a = new Dog("Rex");

if (a instanceof Dog d) {   // pattern matching
    d.fetch();              // safe: d is known to be a Dog
}`,
      },
      {
        type: "callout",
        variant: "tip",
        text: "Prefer polymorphic method calls over long `instanceof` chains. If you find yourself checking types repeatedly, the behaviour probably belongs in the classes themselves.",
      },
      { type: "h", text: "Why polymorphism matters" },
      {
        type: "list",
        items: [
          "You can write code against a general type and add new subtypes later.",
          "Algorithms do not need to know every concrete class.",
          "It enables frameworks, plugins and extensible systems.",
        ],
      },
    ],
    quiz: [
      {
        q: "Overloading is resolved at:",
        options: ["runtime", "compile time", "load time", "never"],
        answer: 1,
        explain:
          "The compiler picks the overload from the argument types, at compile time.",
      },
      {
        q: "Overriding is resolved at:",
        options: ["compile time", "runtime", "design time", "parse time"],
        answer: 1,
        explain: "Dynamic dispatch chooses the overridden method at runtime.",
      },
      {
        q: "Two methods form an overload when they differ in:",
        options: [
          "Name only",
          "Parameter list",
          "Return type only",
          "Visibility only",
        ],
        answer: 1,
        explain:
          "Overloading is determined by parameter number, type or order -- not return type.",
      },
      {
        q: "`Animal a = new Dog();` is an example of:",
        options: ["Downcasting", "Upcasting", "Overloading", "Boxing"],
        answer: 1,
        explain:
          "Assigning a subclass instance to a superclass reference is upcasting, done automatically.",
      },
      {
        q: "Given `Animal a = new Dog(); a.speak();`, which `speak` runs?",
        options: [
          "Animal.speak always",
          "Dog.speak, due to dynamic dispatch",
          "The compiler errors",
          "Both run",
        ],
        answer: 1,
        explain:
          "The runtime type (Dog) determines the method invoked.",
      },
      {
        q: "Downcasting is unsafe because:",
        options: [
          "It is always illegal",
          "The object may not actually be of the target subtype",
          "It changes the object's class",
          "It requires a constructor",
        ],
        answer: 1,
        explain:
          "If the object is not that subtype, a ClassCastException is thrown at runtime.",
      },
      {
        q: "`if (a instanceof Dog d)` is an example of:",
        options: [
          "Overloading",
          "Pattern matching for instanceof",
          "Serialization",
          "Generics",
        ],
        answer: 1,
        explain:
          "Pattern matching binds `d` as a Dog within the block, avoiding a separate cast.",
      },
      {
        q: "Can return type alone distinguish two overloaded methods?",
        options: [
          "Yes, always",
          "No, parameter lists must differ",
          "Only for static methods",
          "Only for constructors",
        ],
        answer: 1,
        explain:
          "Return type does not participate in overload resolution; parameters must differ.",
      },
      {
        q: "The main design benefit of runtime polymorphism is:",
        options: [
          "Faster compilation",
          "Writing code against a general type and adding subtypes later",
          "Eliminating the need for classes",
          "Reducing memory use",
        ],
        answer: 1,
        explain:
          "It lets algorithms work with an abstraction while concrete types vary and grow.",
      },
      {
        q: "Which is an example of compile-time polymorphism?",
        options: [
          "A subclass overriding a method",
          "Overloaded `print(int)` and `print(String)`",
          "A cast to a subclass",
          "A `final` field",
        ],
        answer: 1,
        explain: "Overloading is the compile-time form of polymorphism.",
      },
    ],
  },

  /* ====================================================================== */
  {
    id: 6,
    title: "Abstraction, Abstract Classes and Interfaces",
    summary:
      "Modelling 'what' without 'how', the role of abstract classes, and designing with interfaces.",
    duration: "30 min",
    level: "Core",
    goals: [
      "Define abstract classes and abstract methods.",
      "Declare and implement interfaces.",
      "Choose between an abstract class and an interface.",
      "Use interfaces to design loosely coupled systems.",
    ],
    sections: [
      { type: "h", text: "Abstracting away detail" },
      {
        type: "p",
        text: "Abstraction means focusing on the essential behaviour of a concept while hiding implementation details. Both abstract classes and interfaces let you define a contract that other classes fulfil.",
      },
      { type: "h", text: "Abstract classes" },
      {
        type: "p",
        text: "An abstract class cannot be instantiated. It may contain abstract methods (no body) that subclasses must implement, alongside fully implemented methods and fields.",
      },
      {
        type: "code",
        text: `abstract class Shape {
    abstract double area();          // subclasses must implement

    void describe() {                 // shared behaviour
        System.out.println("Area is " + area());
    }
}

class Circle extends Shape {
    private final double r;
    Circle(double r) { this.r = r; }

    @Override
    double area() { return Math.PI * r * r; }
}`,
      },
      { type: "h", text: "Interfaces" },
      {
        type: "p",
        text: "An interface is a pure contract: a set of method signatures that implementing classes must provide. A class can implement many interfaces, which is how Java achieves a form of multiple inheritance of type.",
      },
      {
        type: "code",
        text: `interface PaymentMethod {
    void pay(double amount);
}

class Card implements PaymentMethod {
    public void pay(double amount) { /* charge card */ }
}

class MobileMoney implements PaymentMethod {
    public void pay(double amount) { /* debit wallet */ }
}`,
      },
      {
        type: "p",
        text: "Interfaces may also declare `default` methods with a body, allowing new methods to be added without breaking existing implementers.",
      },
      { type: "h", text: "Choosing between them" },
      {
        type: "list",
        items: [
          "Use an interface when unrelated classes should share a capability (Comparable, Runnable).",
          "Use an abstract class when related classes share common state and partial implementation.",
          "A class extends one class but may implement many interfaces.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Program to an interface, not an implementation. Your code should depend on `PaymentMethod`, not on `Card`, so new payment types need no changes to callers.",
      },
    ],
    quiz: [
      {
        q: "An abstract class differs from a concrete class because it:",
        options: [
          "Cannot have any methods",
          "Cannot be instantiated directly",
          "Cannot have fields",
          "Must be static",
        ],
        answer: 1,
        explain:
          "Abstract classes cannot be instantiated; they exist to be extended.",
      },
      {
        q: "An abstract method:",
        options: [
          "Has a full body",
          "Has no body and must be implemented by subclasses",
          "Must be static",
          "Cannot be overridden",
        ],
        answer: 1,
        explain:
          "An abstract method declares a signature with no implementation.",
      },
      {
        q: "A class can implement how many interfaces?",
        options: ["Exactly one", "At most two", "Many", "None"],
        answer: 2,
        explain:
          "Java allows a class to implement multiple interfaces, providing multiple inheritance of type.",
      },
      {
        q: "A class can extend how many classes?",
        options: ["Exactly one", "Two", "Many", "Zero only"],
        answer: 0,
        explain:
          "Java supports single inheritance of classes to avoid ambiguity.",
      },
      {
        q: "A `default` method in an interface:",
        options: [
          "Is abstract and must be implemented",
          "Provides a body so implementers need not override it",
          "Cannot be called",
          "Must be private",
        ],
        answer: 1,
        explain:
          "Default methods allow adding behaviour to interfaces without breaking existing implementations.",
      },
      {
        q: "Which BEST suits an interface rather than an abstract class?",
        options: [
          "Related classes sharing common fields and partial logic",
          "Unrelated classes that share a capability like `Comparable`",
          "A class that needs private helper methods only",
          "A class with only static utilities",
        ],
        answer: 1,
        explain:
          "Capabilities shared by unrelated types are ideal for interfaces.",
      },
      {
        q: "Can an interface contain constants (fields)?",
        options: [
          "No, interfaces have no fields",
          "Yes, fields are implicitly public static final",
          "Only private fields",
          "Only instance fields",
        ],
        answer: 1,
        explain:
          "Interface fields are implicitly public, static and final constants.",
      },
      {
        q: "'Program to an interface, not an implementation' encourages:",
        options: [
          "Hard-coding concrete class names",
          "Depending on abstractions so implementations can vary",
          "Avoiding interfaces entirely",
          "Using only static methods",
        ],
        answer: 1,
        explain:
          "Depending on the abstraction decouples callers from concrete implementations.",
      },
      {
        q: "Which statement is TRUE?",
        options: [
          "An interface can be instantiated with `new`",
          "An object of a class implementing an interface can be referenced by the interface type",
          "Abstract classes cannot have constructors",
          "Interfaces cannot be extended",
        ],
        answer: 1,
        explain:
          "A reference of interface type can hold any implementing object; the interface itself cannot be instantiated.",
      },
      {
        q: "Why must an implementing class provide all non-default interface methods?",
        options: [
          "To satisfy the contract declared by the interface",
          "Because interfaces have bodies",
          "Because of garbage collection",
          "Because of overloading rules",
        ],
        answer: 0,
        explain:
          "The interface defines a contract; implementers must fulfil every abstract method.",
      },
    ],
  },

  /* ====================================================================== */
  {
    id: 7,
    title: "Exception Handling",
    summary:
      "Recovering gracefully from errors with try, catch, finally, and designing your own exception types.",
    duration: "30 min",
    level: "Applied",
    goals: [
      "Use try/catch/finally to handle errors.",
      "Distinguish checked from unchecked exceptions.",
      "Throw and propagate exceptions correctly.",
      "Create and use custom exceptions.",
    ],
    sections: [
      { type: "h", text: "What is an exception?" },
      {
        type: "p",
        text: "An exception is an event that disrupts the normal flow of execution. Instead of ignoring errors or crashing, programs can catch exceptions, recover, or report them meaningfully.",
      },
      {
        type: "code",
        text: `try {
    int result = 10 / divisor;
    System.out.println("Result: " + result);
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero: " + e.getMessage());
} finally {
    System.out.println("This always runs");
}`,
      },
      {
        type: "callout",
        text: "`finally` runs whether or not an exception occurred and is used to release resources.",
      },
      { type: "h", text: "Checked vs unchecked" },
      {
        type: "list",
        items: [
          "Checked exceptions (subclasses of Exception, not RuntimeException) must be either caught or declared with `throws`. Example: IOException.",
          "Unchecked exceptions (subclasses of RuntimeException) are not enforced by the compiler. Examples: NullPointerException, IllegalArgumentException.",
          "Errors (subclasses of Error) represent serious problems like OutOfMemoryError and are usually not caught.",
        ],
      },
      {
        type: "code",
        text: `// Declaring a checked exception for the caller to handle
public String readFirstLine(Path path) throws IOException {
    return Files.readAllLines(path).get(0);
}`,
      },
      { type: "h", text: "Throwing and custom exceptions" },
      {
        type: "p",
        text: "Use `throw` to signal a problem. For domain-specific errors, define your own exception class so callers can react precisely.",
      },
      {
        type: "code",
        text: `public class InsufficientFundsException extends Exception {
    public InsufficientFundsException(String message) {
        super(message);
    }
}

public void withdraw(double amount) throws InsufficientFundsException {
    if (amount > balance) {
        throw new InsufficientFundsException("Balance too low");
    }
    balance -= amount;
}`,
      },
      { type: "h", text: "try-with-resources" },
      {
        type: "p",
        text: "For objects that must be closed (files, streams, connections), try-with-resources closes them automatically, even if an exception is thrown.",
      },
      {
        type: "code",
        text: `try (BufferedReader reader = Files.newBufferedReader(path)) {
    String line = reader.readLine();
    System.out.println(line);
} catch (IOException e) {
    e.printStackTrace();
}`,
      },
      {
        type: "callout",
        variant: "tip",
        text: "Catch the most specific exception you can handle, and never silently swallow an exception with an empty catch block.",
      },
    ],
    quiz: [
      {
        q: "Which block always executes whether or not an exception occurs?",
        options: ["try", "catch", "finally", "throw"],
        answer: 2,
        explain: "`finally` runs in all normal and exceptional paths.",
      },
      {
        q: "Checked exceptions must be:",
        options: [
          "Ignored",
          "Caught or declared with `throws`",
          "Only thrown by the JVM",
          "Declared static",
        ],
        answer: 1,
        explain:
          "The compiler requires checked exceptions to be handled or propagated.",
      },
      {
        q: "Which is an unchecked exception?",
        options: ["IOException", "SQLException", "NullPointerException", "FileNotFoundException"],
        answer: 2,
        explain:
          "NullPointerException extends RuntimeException, so it is unchecked.",
      },
      {
        q: "What does `throw` do?",
        options: [
          "Declares that a method may throw an exception",
          "Signals an exception at a specific point in code",
          "Catches an exception",
          "Closes a resource",
        ],
        answer: 1,
        explain:
          "`throw` raises an exception; `throws` (in a signature) declares one.",
      },
      {
        q: "Blocking multiple catch clauses from running for one throw is achieved because:",
        options: [
          "Only the first matching catch block executes",
          "All catch blocks always run",
          "catch blocks run in reverse order",
          "finally prevents catch blocks",
        ],
        answer: 0,
        explain:
          "Java executes only the first catch whose type matches the thrown exception.",
      },
      {
        q: "A custom exception class typically extends:",
        options: ["Object", "Thread", "Exception or RuntimeException", "Error"],
        answer: 2,
        explain:
          "Extend Exception for checked or RuntimeException for unchecked custom errors.",
      },
      {
        q: "try-with-resources automatically:",
        options: [
          "Retries the code on failure",
          "Closes the declared resources",
          "Swallows all exceptions",
          "Makes the code run in a new thread",
        ],
        answer: 1,
        explain:
          "Resources declared in the try header are closed automatically.",
      },
      {
        q: "Which is the worst practice when handling exceptions?",
        options: [
          "Logging the exception",
          "Catching the most specific type",
          "An empty catch block that ignores the error",
          "Rethrowing with added context",
        ],
        answer: 2,
        explain:
          "Silently swallowing exceptions hides bugs and makes failures impossible to diagnose.",
      },
      {
        q: "Why declare `throws IOException` on a method?",
        options: [
          "To catch the exception inside the method",
          "To inform callers they must handle or propagate it",
          "To prevent the exception being thrown",
          "To make the method abstract",
        ],
        answer: 1,
        explain:
          "It propagates the responsibility of handling a checked exception to the caller.",
      },
      {
        q: "If code in `try` throws and the matching `catch` also throws, will `finally` still run?",
        options: [
          "No, the catch exception prevents it",
          "Yes, finally always runs before the exception propagates",
          "Only if the catch is empty",
          "Only for unchecked exceptions",
        ],
        answer: 1,
        explain:
          "`finally` executes before control leaves the try/catch construct, regardless.",
      },
    ],
  },

  /* ====================================================================== */
  {
    id: 8,
    title: "Collections and Data Structures",
    summary:
      "Working with List, Set and Map, choosing the right structure, and understanding generics and complexity.",
    duration: "34 min",
    level: "Applied",
    goals: [
      "Use List, Set and Map collections appropriately.",
      "Understand generics and type safety.",
      "Compare ArrayList and LinkedList performance.",
      "Reason about time complexity for common operations.",
    ],
    sections: [
      { type: "h", text: "The collections framework" },
      {
        type: "p",
        text: "Java's collections framework provides ready-made data structures. The three core interfaces are List (ordered, indexed, duplicates allowed), Set (no duplicates) and Map (key–value pairs).",
      },
      {
        type: "code",
        text: `List<String> names = new ArrayList<>();
names.add("Amina");
names.add("Ben");
names.add("Amina");        // duplicates allowed
names.get(0);              // indexing

Set<String> unique = new HashSet<>(names); // {Amina, Ben}

Map<String, Integer> ages = new HashMap<>();
ages.put("Amina", 21);
ages.get("Amina");         // 21
ages.containsKey("Ben");   // false`,
      },
      { type: "h", text: "Generics" },
      {
        type: "p",
        text: "Generics let you specify the element type, e.g. `List<String>`. This gives compile-time type safety and removes the need for casts.",
      },
      {
        type: "code",
        text: `List<String> words = new ArrayList<>();
words.add("hello");
String first = words.get(0);   // no cast needed

List raw = new ArrayList();     // raw type -- avoid
raw.add(42);                    // unsafe`,
      },
      {
        type: "callout",
        variant: "warn",
        text: "Always use parameterised types. Raw types push errors from compile time to runtime.",
      },
      { type: "h", text: "Choosing a structure" },
      {
        type: "list",
        items: [
          "Need order and indexing -> ArrayList (fast random access).",
          "Frequent insert/remove at the ends or middle with few reads -> LinkedList.",
          "Need uniqueness and fast membership tests -> HashSet.",
          "Need uniqueness kept in sorted order -> TreeSet.",
          "Need key–value lookup -> HashMap (unordered, very fast).",
          "Need sorted keys -> TreeMap.",
        ],
      },
      { type: "h", text: "Time complexity" },
      {
        type: "list",
        items: [
          "ArrayList: get O(1); add at end amortised O(1); insert/remove in middle O(n).",
          "LinkedList: get O(n); insert/remove at a known node O(1).",
          "HashSet / HashMap: add/get/contains O(1) on average.",
          "TreeSet / TreeMap: operations O(log n).",
        ],
      },
      {
        type: "p",
        text: "Iterate with the enhanced for loop, and never modify a collection structurally while iterating it -- use an Iterator's `remove()` instead.",
      },
      {
        type: "code",
        text: `for (String name : names) {
    System.out.println(name);
}

Iterator<String> it = names.iterator();
while (it.hasNext()) {
    if (it.next().isBlank()) {
        it.remove();   // safe removal during iteration
    }
}`,
      },
      {
        type: "callout",
        variant: "tip",
        text: "If two objects are `equals`, they must have the same `hashCode`. Violating this rule breaks HashSet and HashMap lookups.",
      },
    ],
    quiz: [
      {
        q: "Which collection guarantees no duplicate elements?",
        options: ["List", "Set", "Queue", "Array"],
        answer: 1,
        explain: "A Set stores unique elements only.",
      },
      {
        q: "Which structure stores key–value pairs?",
        options: ["List", "Set", "Map", "Queue"],
        answer: 2,
        explain: "A Map maps keys to values, e.g. HashMap.",
      },
      {
        q: "The main benefit of generics like `List<String>` is:",
        options: [
          "Faster runtime",
          "Compile-time type safety without casts",
          "Automatic sorting",
          "Automatic thread safety",
        ],
        answer: 1,
        explain:
          "Generics catch type errors at compile time and remove explicit casting.",
      },
      {
        q: "Which operation is O(1) on an ArrayList?",
        options: [
          "Random access by index",
          "Insert at the front",
          "Remove from the middle",
          "Search for a value",
        ],
        answer: 0,
        explain:
          "ArrayList supports constant-time indexed access; middle insertions/removals are O(n).",
      },
      {
        q: "Average time complexity of HashMap lookup is:",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: 0,
        explain:
          "Hashing gives average constant-time get/put, assuming a good hashCode distribution.",
      },
      {
        q: "Which rule must `equals()` and `hashCode()` obey?",
        options: [
          "They may be unrelated",
          "Equal objects must have equal hash codes",
          "Hash codes must be unique forever",
          "equals may ignore hashCode entirely",
        ],
        answer: 1,
        explain:
          "The contract requires equal objects to share a hash code, or hash-based collections misbehave.",
      },
      {
        q: "Modifying a collection while iterating a for-each loop may cause:",
        options: [
          "A compile error",
          "ConcurrentModificationException",
          "Automatic re-sorting",
          "Memory leak",
        ],
        answer: 1,
        explain:
          "Structural modification during iteration throws ConcurrentModificationException; use Iterator.remove().",
      },
      {
        q: "Which keeps its elements sorted?",
        options: ["HashSet", "ArrayList", "TreeSet", "LinkedList"],
        answer: 2,
        explain:
          "TreeSet maintains elements in sorted order (O(log n) operations).",
      },
      {
        q: "`List<String> list = new ArrayList<>();` -- what does the empty `<>` mean?",
        options: [
          "The list is empty",
          "The element type is inferred from the variable declaration",
          "No elements are allowed",
          "It is a raw type",
        ],
        answer: 1,
        explain:
          "The diamond operator infers the generic type from context.",
      },
      {
        q: "Choosing between ArrayList and LinkedList should mainly consider:",
        options: [
          "Alphabetical order of names",
          "The dominant operations (indexed access vs insert/remove)",
          "The number of methods available",
          "Which one is newer",
        ],
        answer: 1,
        explain:
          "Pick based on whether your workload is access-heavy (ArrayList) or insertion/removal-heavy (LinkedList).",
      },
    ],
  },

  /* ====================================================================== */
  {
    id: 9,
    title: "File I/O and Serialization",
    summary:
      "Reading and writing files, stream handling, the modern Files API, and persisting objects.",
    duration: "30 min",
    level: "Applied",
    goals: [
      "Read and write text files with modern APIs.",
      "Explain byte streams versus character streams.",
      "Handle file exceptions safely with try-with-resources.",
      "Understand the basics of serialization and data formats.",
    ],
    sections: [
      { type: "h", text: "Reading and writing text" },
      {
        type: "p",
        text: "The `java.nio.file.Files` and `Path` classes provide concise, modern helpers for common file operations. Paths are constructed relative to the working directory or an absolute location.",
      },
      {
        type: "code",
        text: `Path path = Path.of("data", "notes.txt");

// Write (creates or overwrites)
Files.writeString(path, "Hello, file!\\nSecond line.");

// Read the whole file
String content = Files.readString(path);
System.out.println(content);

// Read line by line -- memory friendly
for (String line : Files.readAllLines(path)) {
    System.out.println(line);
}`,
      },
      { type: "h", text: "Byte streams vs character streams" },
      {
        type: "list",
        items: [
          "Byte streams (InputStream/OutputStream) handle raw binary data.",
          "Character streams (Reader/Writer) handle text and apply character encoding automatically.",
          "Buffered streams wrap others to reduce disk access and improve performance.",
        ],
      },
      {
        type: "code",
        text: `try (BufferedWriter writer = Files.newBufferedWriter(path)) {
    writer.write("First line");
    writer.newLine();
    writer.write("Second line");
} catch (IOException e) {
    System.err.println("Write failed: " + e.getMessage());
}`,
      },
      {
        type: "callout",
        variant: "warn",
        text: "Without buffering, a program that writes one character at a time may perform thousands of small disk operations.",
      },
      { type: "h", text: "Serialization" },
      {
        type: "p",
        text: "Serialization converts an object into a byte stream that can be written to disk or sent over a network, so it can be reconstructed later. In Java, a class implements `Serializable` to opt in.",
      },
      {
        type: "code",
        text: `class Player implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    int score;
}

// Write the object
try (ObjectOutputStream out =
         new ObjectOutputStream(new FileOutputStream("player.dat"))) {
    out.writeObject(new Player());
}`,
      },
      {
        type: "p",
        text: "In modern applications, text-based formats such as JSON or CSV are often preferred over Java serialization because they are human-readable, language-independent and safer to exchange.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Always close files. try-with-resources guarantees the file handle is released even when an exception occurs.",
      },
    ],
    quiz: [
      {
        q: "Which class provides modern helpers like `readString` and `writeString`?",
        options: ["java.io.File", "java.nio.file.Files", "java.util.Stream", "java.lang.System"],
        answer: 1,
        explain:
          "`Files` (java.nio.file) offers convenient static methods for reading and writing files.",
      },
      {
        q: "Character streams primarily handle:",
        options: [
          "Raw binary bytes",
          "Text with encoding applied",
          "Only images",
          "Network packets",
        ],
        answer: 1,
        explain:
          "Readers/Writers work with characters and handle encoding; streams work with raw bytes.",
      },
      {
        q: "Why use a BufferedWriter?",
        options: [
          "To encrypt data",
          "To reduce the number of disk writes and improve performance",
          "To compress files automatically",
          "To make files read-only",
        ],
        answer: 1,
        explain:
          "Buffering collects data in memory and flushes it in larger chunks, cutting overhead.",
      },
      {
        q: "Which guarantee does try-with-resources provide?",
        options: [
          "The file is never overwritten",
          "Resources are closed even if an exception occurs",
          "Data is compressed",
          "The write is encrypted",
        ],
        answer: 1,
        explain:
          "It closes declared resources automatically on normal and exceptional exit.",
      },
      {
        q: "A class must implement which interface to be Java-serializable?",
        options: ["Cloneable", "Serializable", "Runnable", "Comparable"],
        answer: 1,
        explain:
          "`java.io.Serializable` is a marker interface that enables serialization.",
      },
      {
        q: "`Files.readAllLines(path)` returns:",
        options: [
          "A single String",
          "A List<String> of the lines",
          "A byte array",
          "An OutputStream",
        ],
        answer: 1,
        explain: "It returns a List of the file's lines.",
      },
      {
        q: "Which is a common advantage of JSON over native Java serialization?",
        options: [
          "It is faster for all workloads",
          "It is human-readable and platform-independent",
          "It encrypts automatically",
          "It avoids needing to close files",
        ],
        answer: 1,
        explain:
          "JSON is readable and interoperable across languages; Java serialization is Java-specific.",
      },
      {
        q: "The `transient` keyword on a field means:",
        options: [
          "The field is serialized twice",
          "The field is skipped during serialization",
          "The field is read-only",
          "The field is encrypted",
        ],
        answer: 1,
        explain:
          "Transient fields are not part of the serialized state.",
      },
      {
        q: "Which exception must you handle when doing file I/O?",
        options: ["IOException", "ThreadDeath", "StackOverflowError", "ClassCastException"],
        answer: 0,
        explain:
          "File operations throw checked IOException, which must be caught or declared.",
      },
      {
        q: "What does `Path.of(\"data\", \"notes.txt\")` build?",
        options: [
          "A folder named data",
          "A file path combining the folder and file name",
          "A URL string",
          "A byte stream",
        ],
        answer: 1,
        explain:
          "Path.of joins the path segments into a single file path.",
      },
    ],
  },

  /* ====================================================================== */
  {
    id: 10,
    title: "Multithreading and Concurrency",
    summary:
      "Running work in parallel, avoiding race conditions with synchronization, and using executors.",
    duration: "34 min",
    level: "Advanced",
    goals: [
      "Create threads with Thread and Runnable.",
      "Describe the thread lifecycle.",
      "Identify and fix race conditions with synchronization.",
      "Use ExecutorService to manage a pool of threads.",
    ],
    sections: [
      { type: "h", text: "Why concurrency?" },
      {
        type: "p",
        text: "A thread is an independent path of execution within a program. Multithreading lets a program do several things at once -- keep a UI responsive, overlap I/O waits, or use multiple CPU cores for computation.",
      },
      {
        type: "code",
        text: `// Implementing Runnable is preferred over extending Thread
class Downloader implements Runnable {
    private final String url;

    Downloader(String url) { this.url = url; }

    @Override
    public void run() {
        System.out.println("Downloading " + url
            + " on " + Thread.currentThread().getName());
    }
}

Thread t = new Thread(new Downloader("file.zip"));
t.start();   // begins execution on a new thread`,
      },
      {
        type: "callout",
        variant: "warn",
        text: "Calling `run()` directly executes on the current thread. Calling `start()` creates a new thread that then invokes `run()`.",
      },
      { type: "h", text: "The thread lifecycle" },
      {
        type: "list",
        items: [
          "New -- created but not started.",
          "Runnable -- ready to run or currently running.",
          "Blocked/Waiting -- paused, e.g. waiting for a lock or I/O.",
          "Terminated -- run() has completed.",
        ],
      },
      { type: "h", text: "Race conditions and synchronization" },
      {
        type: "p",
        text: "When multiple threads access shared mutable data without coordination, results become unpredictable. This is a race condition. The `synchronized` keyword ensures only one thread executes a critical section at a time.",
      },
      {
        type: "code",
        text: `class Counter {
    private int count = 0;

    // Only one thread may run this method at a time
    public synchronized void increment() {
        count++;
    }

    public synchronized int get() {
        return count;
    }
}`,
      },
      {
        type: "callout",
        text: "The increment `count++` is not atomic -- it reads, adds and writes. Without synchronization, two threads can interleave and lose an update.",
      },
      { type: "h", text: "Executors and thread pools" },
      {
        type: "p",
        text: "Creating a thread per task does not scale. An ExecutorService reuses a pool of threads, queues tasks and returns Future objects you can use to retrieve results.",
      },
      {
        type: "code",
        text: `ExecutorService pool = Executors.newFixedThreadPool(4);

Future<Integer> result = pool.submit(() -> {
    // work...
    return 42;
});

System.out.println(result.get());  // blocks until ready
pool.shutdown();                    // release the threads`,
      },
      {
        type: "p",
        text: "Higher-level utilities such as `AtomicInteger`, `ConcurrentHashMap` and the `java.util.concurrent` package offer thread-safe alternatives that are often simpler and faster than manual locking.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "The safest concurrency strategy is to share as little mutable state as possible. Immutable data needs no locks at all.",
      },
    ],
    quiz: [
      {
        q: "Which method actually starts a new thread of execution?",
        options: ["run()", "start()", "init()", "execute()"],
        answer: 1,
        explain:
          "`start()` creates a new thread that then calls `run()`. Calling `run()` directly stays on the current thread.",
      },
      {
        q: "Why is implementing Runnable usually preferred over extending Thread?",
        options: [
          "It runs faster",
          "It frees the class to extend another class and separates task from mechanism",
          "Thread cannot be extended",
          "Runnable is required by the JVM",
        ],
        answer: 1,
        explain:
          "Runnable separates the task from the thread machinery and preserves single inheritance for another class.",
      },
      {
        q: "A race condition occurs when:",
        options: [
          "Threads run one at a time",
          "Multiple threads access shared mutable state without coordination",
          "A thread is blocked on I/O",
          "No threads are created",
        ],
        answer: 1,
        explain:
          "Uncoordinated concurrent access to shared mutable data produces unpredictable results.",
      },
      {
        q: "The `synchronized` keyword ensures:",
        options: [
          "Only one thread executes the critical section at a time",
          "The method runs twice",
          "Threads run in priority order",
          "The method never blocks",
        ],
        answer: 0,
        explain:
          "Synchronization provides mutual exclusion so a critical section runs for one thread at a time.",
      },
      {
        q: "Which is a thread state in the lifecycle?",
        options: ["New", "Encrypted", "Serialized", "Compiled"],
        answer: 0,
        explain:
          "States include New, Runnable, Blocked/Waiting and Terminated.",
      },
      {
        q: "What does `ExecutorService` primarily provide?",
        options: [
          "A file system",
          "A managed pool of reusable threads",
          "A new programming language",
          "Database access",
        ],
        answer: 1,
        explain:
          "Executors manage a thread pool, queue tasks and expose results via Future.",
      },
      {
        q: "`Future.get()` does what?",
        options: [
          "Starts a thread",
          "Blocks until the task's result is available",
          "Cancels all threads",
          "Returns immediately with null",
        ],
        answer: 1,
        explain:
          "get() waits for the asynchronous task to complete and returns its result.",
      },
      {
        q: "Which is the safest approach to concurrency problems?",
        options: [
          "Synchronize every method",
          "Minimise shared mutable state; prefer immutability",
          "Use as many threads as possible",
          "Never use threads",
        ],
        answer: 1,
        explain:
          "Less shared mutable state means fewer opportunities for races; immutable data is inherently safe.",
      },
      {
        q: "Why can `count++` be unsafe in multithreaded code?",
        options: [
          "It is too slow",
          "It is not atomic -- read, add and write can interleave",
          "It uses too much memory",
          "It works only with static fields",
        ],
        answer: 1,
        explain:
          "Because it is a compound operation, another thread can modify the value between read and write.",
      },
      {
        q: "A class that is immutable and shared between threads:",
        options: [
          "Always needs synchronization",
          "Is safe to share without locks",
          "Cannot be used in threads",
          "Must be static",
        ],
        answer: 1,
        explain:
          "Immutable objects cannot change, so they are safely shareable without synchronisation.",
      },
    ],
  },
];
