/* ==========================================================================
   CIT 3252 — Application Programming (Supplementary/Special Exam)
   Meru University of Science and Technology — publicly published past paper.
   Full model answers. Blocks: {type:'p'|'list'|'code'|'note'|'key'}
   ========================================================================== */

var EXAM_PAPER = {
  meta: {
    code: "CIT 3252",
    title: "Application Programming",
    session:
      "Meru University of Science and Technology · Supplementary / Special Examination · 2 Hours",
    instructions: [
      "Answer Question 1 (compulsory) and ANY OTHER TWO questions.",
      "Time allowed: 2 hours.",
      "Give C#.NET / VB.NET and ADO.NET code where required.",
      "Marks are shown in brackets at the end of each part.",
    ],
  },
  sections: [
    /* ================================================================== */
    {
      id: "A",
      title: "Section A — Compulsory",
      intro: "Question 1 is compulsory. Answer ALL parts.",
      questions: [
        {
          n: "Question 1",
          title: "Development process, .NET controls, OOP and a cinema system",
          marks: 30,
          parts: [
            {
              label: "(a)",
              marks: 6,
              prompt: "Discuss the process of application development.",
              answer: [
                {
                  type: "p",
                  text: "Application development follows a lifecycle that moves from understanding the problem to maintaining the delivered system. The common phases are:",
                },
                {
                  type: "list",
                  items: [
                    "Requirements gathering and analysis — interview users, study the current system, and document functional and non-functional requirements.",
                    "Design — produce the software architecture, database schema, user-interface designs and class models.",
                    "Implementation (coding) — write the program in the chosen language (e.g. C#.NET) following the design.",
                    "Testing — verify each unit, then integration, system and user-acceptance testing to find and fix defects.",
                    "Deployment — install the application and migrate data into the production environment.",
                    "Maintenance — correct faults, adapt to change and enhance the system after release.",
                  ],
                },
                {
                  type: "note",
                  text: "Strong answers mention that the phases are iterative — testing may send you back to design or requirements — and name a model such as the waterfall or incremental/agile approach.",
                },
              ],
            },
            {
              label: "(b)",
              marks: 4,
              prompt:
                "Explain the process of including a toolbar in a .NET application.",
              answer: [
                {
                  type: "p",
                  text: "In Windows Forms the toolbar is provided by the ToolStrip control. You add it and its buttons, set their properties and wire up click events.",
                },
                {
                  type: "list",
                  items: [
                    "Open the form in the designer and drag a ToolStrip from the Toolbox onto it (it docks to the top by default).",
                    "Add ToolStripButton items (and separators/labels) from the drop-down on the strip.",
                    "Set properties such as Text, Image, DisplayStyle and ToolTipText on each button.",
                    "Double-click a button to generate its Click event handler and write the action it performs.",
                  ],
                },
                {
                  type: "code",
                  text: `// Adding a toolbar in code
ToolStrip strip = new ToolStrip();
ToolStripButton saveBtn = new ToolStripButton("Save");
saveBtn.Click += (s, e) => MessageBox.Show("Saving...");

strip.Items.Add(saveBtn);
this.Controls.Add(strip);          // add the toolbar to the form`,
                },
              ],
            },
            {
              label: "(c)",
              marks: 6,
              prompt:
                "Define the terms class, control and object as used in C#.NET, giving an example of each.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Class — a blueprint or template that defines the fields (data) and methods (behaviour) common to a set of objects. It does not itself occupy memory for data until an object is created.",
                    "Object — a concrete instance of a class created at run time with the new keyword. Each object has its own copy of the instance data.",
                    "Control — a reusable visual component on a Windows Form (e.g. Button, TextBox, Label). A control is itself an object; every control class ultimately derives from System.Windows.Forms.Control.",
                  ],
                },
                {
                  type: "code",
                  text: `// Class definition (blueprint)
public class Student
{
    public string Name;
    public int Marks;
    public void Display() => Console.WriteLine(Name + ": " + Marks);
}

// Object — an instance of the class
Student s = new Student();
s.Name = "Amina";
s.Display();

// Control — an object of a GUI class
Button btn = new Button();
btn.Text = "Click me";`,
                },
              ],
            },
            {
              label: "(d)(i)",
              marks: 6,
              prompt:
                "Using a three-tier approach, briefly illustrate the software architectural design for the Cinema Land system. List any three elements in each tier.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Presentation tier (user interface) — cinema entry form, venue/takings entry form, reports/query screens; three elements: (1) Cinema registration form, (2) Venue/takings input form, (3) Reports viewer.",
                    "Business logic tier — classes and rules that model the domain and enforce constraints; three elements: (1) Cinema class (name, capacity, employees, location, manager), (2) Venue class (start date, end date, takings, attendance), (3) Film/Takings calculator service methods.",
                    "Data access / data tier — the database and the code that talks to it; three elements: (1) CinemaDB (tables Cinema, Film, Venue, VenueFilm), (2) ADO.NET data-access classes (Connection, DataAdapter), (3) Stored procedures / queries for takings and attendance.",
                  ],
                },
                {
                  type: "note",
                  text: "Tiers communicate top-down: the presentation tier calls the business tier, which calls the data tier. This separation improves maintainability and lets each tier change independently.",
                },
              ],
            },
            {
              label: "(d)(ii)",
              marks: 8,
              prompt:
                "Discuss the ADO.NET data access model. Explain the components required to link a venues data-entry form to the cinema database, and illustrate how the objects are instantiated from the relevant classes.",
              answer: [
                {
                  type: "p",
                  text: "ADO.NET is a disconnected data-access model. An application opens a connection, fills an in-memory DataSet/DataTable through a DataAdapter, then closes the connection. The form works with the in-memory data and changes are written back later, minimising the time the database connection is held open.",
                },
                {
                  type: "list",
                  items: [
                    "Connection — establishes the session with the data source (SqlConnection for SQL Server, OleDbConnection for Access).",
                    "Command — carries a SQL statement or stored procedure (SELECT/INSERT/UPDATE).",
                    "DataAdapter — bridges the data source and the DataSet; Fill() loads data and Update() writes changes back.",
                    "DataSet / DataTable — an in-memory, disconnected copy of the data that binds to form controls.",
                    "CommandBuilder (optional) — auto-generates the INSERT/UPDATE/DELETE commands needed for updates.",
                  ],
                },
                {
                  type: "code",
                  text: `string connStr =
    @"Data Source=.\\SQLEXPRESS;Initial Catalog=CinemaDB;Integrated Security=True";

using (SqlConnection conn = new SqlConnection(connStr))
{
    // 1. Instantiate the adapter with a query and the connection
    SqlDataAdapter da = new SqlDataAdapter(
        "SELECT VenueId, CinemaCode, FilmTitle, StartDate, EndDate, Takings FROM Venue",
        conn);
    SqlCommandBuilder builder = new SqlCommandBuilder(da); // enables Update()

    // 2. Fill an in-memory DataSet from the database
    DataSet ds = new DataSet();
    da.Fill(ds, "Venue");

    // 3. Bind the venues form grid to the data
    dataGridView1.DataSource = ds.Tables["Venue"];

    // 4. Persist edits back to the database
    // (call after user edits) da.Update(ds, "Venue");
}`,
                },
              ],
            },
          ],
          guide: [
            "(a) award marks for a coherent lifecycle; naming at least five phases with brief explanation.",
            "(b) ToolStrip + buttons + click event = full marks.",
            "(c) one mark pair per term with a correct example; the Control answer must note it is a GUI object.",
            "(d)(i) three tiers correctly separated with three credible elements each.",
            "(d)(ii) must mention the disconnected model, at least Connection/DataAdapter/DataSet, and show instantiation code.",
          ],
        },
      ],
    },

    /* ================================================================== */
    {
      id: "B",
      title: "Section B — Answer ANY TWO",
      intro: "Answer any TWO of Questions 2, 3, 4 and 5.",
      questions: [
        /* --------------------------- Question 2 ------------------------- */
        {
          n: "Question 2",
          title: "Validation, VB.NET data access and component-based development",
          marks: 20,
          parts: [
            {
              label: "(a)",
              marks: 6,
              prompt:
                "State any THREE data-validation techniques used in a user interface and give a code snippet to achieve each.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Presence (required-field) validation — the field must not be empty.",
                    "Range / type validation — the value must be numeric and within limits.",
                    "Format validation — the value must match a pattern, e.g. a valid email address.",
                  ],
                },
                {
                  type: "code",
                  text: `// 1. Presence validation
if (string.IsNullOrWhiteSpace(txtName.Text))
{
    MessageBox.Show("Name is required");
    return;
}

// 2. Range / type validation
if (!int.TryParse(txtMarks.Text, out int marks) || marks < 0 || marks > 100)
{
    MessageBox.Show("Marks must be a number between 0 and 100");
    return;
}

// 3. Format validation (email) using a regular expression
var emailPattern = @"^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$";
if (!System.Text.RegularExpressions.Regex.IsMatch(txtEmail.Text, emailPattern))
{
    MessageBox.Show("Invalid email address");
    return;
}`,
                },
              ],
            },
            {
              label: "(b)",
              marks: 8,
              prompt:
                "Explain how Visual Basic will link up with a database using ADO.NET code only.",
              answer: [
                {
                  type: "p",
                  text: "Visual Basic uses the same ADO.NET classes as C# (in the System.Data namespace). You create a connection, a data adapter and a DataSet, fill the DataSet, and bind it to a control such as a DataGridView. Using code only (no designers) means the objects are declared and set up programmatically.",
                },
                {
                  type: "code",
                  text: `Imports System.Data
Imports System.Data.OleDb

Public Class StudentForm

    Private Sub StudentForm_Load(sender As Object, e As EventArgs) _
            Handles MyBase.Load

        Dim connStr As String =
            "Provider=Microsoft.Jet.OLEDB.4.0;" &
            "Data Source=C:\\registration system\\student administration.mdb"

        Dim conn As New OleDbConnection(connStr)
        Dim da As New OleDbDataAdapter("SELECT * FROM student", conn)
        Dim ds As New DataSet()

        da.Fill(ds, "student")          ' opens and closes the connection
        DataGridView1.DataSource = ds.Tables("student")
    End Sub

End Class`,
                },
                {
                  type: "note",
                  text: "Marks are earned for: correct Imports, a valid connection string, creating the Connection/DataAdapter/DataSet, calling Fill, and binding the result to a control.",
                },
              ],
            },
            {
              label: "(c)",
              marks: 6,
              prompt:
                "Discuss the challenges of developing an application using components.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Integration complexity — components from different vendors may not fit together cleanly, requiring adapters or glue code.",
                    "Versioning and compatibility — upgrading one component can break others (DLL hell); interfaces must remain stable.",
                    "Performance overhead — the extra layers and inter-process/remote calls that components introduce can slow the system.",
                    "Security — third-party components may contain vulnerabilities you do not control, and trust boundaries multiply.",
                    "Testing and debugging — defects may originate inside a component you did not write and cannot easily inspect.",
                    "Dependency management and distribution — tracking and deploying all required components and their versions is error-prone.",
                  ],
                },
              ],
            },
          ],
          guide: [
            "(a) three named techniques with working snippets.",
            "(b) correct VB ADO.NET flow and binding; awarding for Fill and DataSource.",
            "(c) any three well-explained challenges (integration, versioning, performance/security) earn full marks.",
          ],
        },

        /* --------------------------- Question 3 ------------------------- */
        {
          n: "Question 3",
          title: "Quality attributes, providers, SQL vs LINQ, and DataTable",
          marks: 20,
          parts: [
            {
              label: "(a)",
              marks: 6,
              prompt: "Explain any THREE software quality attributes.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Usability — how easily and efficiently users can learn and operate the software; measured by learnability, efficiency and user satisfaction.",
                    "Reliability — the ability of the system to perform its required functions without failure over time; related to availability and fault tolerance.",
                    "Maintainability — how easily the software can be modified to fix defects or add features; depends on modularity, readability and documentation.",
                    "(Other acceptable attributes: performance/efficiency, portability, security, scalability, testability.)",
                  ],
                },
              ],
            },
            {
              label: "(b)",
              marks: 4,
              prompt: "Differentiate between a data provider and a connection.",
              answer: [
                {
                  type: "list",
                  items: [
                    "A data provider is a set of ADO.NET classes (e.g. SqlClient, OleDb, Odbc) that enables communication with a particular kind of data source. It is the 'dialect' your code speaks.",
                    "A connection is a single object (e.g. SqlConnection) that represents an actual open session/link to a specific data source. It is an instance, created from a provider's Connection class.",
                    "In short: the provider is the family of classes; the connection is one object created from that family to talk to one database.",
                  ],
                },
              ],
            },
            {
              label: "(c)",
              marks: 2,
              prompt: "Differentiate between SQL and LINQ.",
              answer: [
                {
                  type: "list",
                  items: [
                    "SQL is a query language executed by a relational database engine against tables; it is checked at run time by the database.",
                    "LINQ is a .NET language feature that queries in-memory objects, collections or databases through providers; it is strongly typed and checked by the compiler.",
                  ],
                },
              ],
            },
            {
              label: "(d)",
              marks: 8,
              prompt:
                "Explain how you can create a DataTable in a DataSet with the following columns: (i) Student name, (ii) Admission number, (iii) Average marks.",
              answer: [
                {
                  type: "p",
                  text: "Create a DataSet, define a DataTable with a name and typed columns, add rows, then attach the table to the DataSet. Setting a primary key and column types keeps the data consistent.",
                },
                {
                  type: "code",
                  text: `// 1. Create the DataSet and DataTable
DataSet ds = new DataSet("School");
DataTable dt = new DataTable("Student");

// 2. Define the columns and their types
dt.Columns.Add("StudentName", typeof(string));
dt.Columns.Add("AdmissionNo", typeof(string));
dt.Columns.Add("AverageMarks", typeof(double));

// 3. (Optional) set a primary key
dt.PrimaryKey = new[] { dt.Columns["AdmissionNo"] };

// 4. Add rows
dt.Rows.Add("Amina Yusuf", "BIT-001", 72.5);
dt.Rows.Add("Ben Otieno", "BIT-002", 65.0);

// 5. Attach the table to the DataSet
ds.Tables.Add(dt);

// 6. Optionally bind to a grid
dataGridView1.DataSource = ds.Tables["Student"];`,
                },
                {
                  type: "note",
                  text: "AverageMarks is declared as double so decimal averages are stored correctly — using int would truncate them.",
                },
              ],
            },
          ],
          guide: [
            "(a) three attributes named and clearly explained.",
            "(b) the provider-vs-connection contrast (family of classes vs a single session object).",
            "(c) concise two-mark contrast (DB-executed vs compiler-checked / objects+DB).",
            "(d) DataSet + DataTable + typed columns + rows + Tables.Add = full marks; primary key/typing are bonus quality.",
          ],
        },

        /* --------------------------- Question 4 ------------------------- */
        {
          n: "Question 4",
          title: "DataReader, ADODC vs code, and connecting to an Access database",
          marks: 20,
          parts: [
            {
              label: "(a)",
              marks: 6,
              prompt:
                "Describe the various DataReader class methods and properties.",
              answer: [
                {
                  type: "p",
                  text: "A DataReader (e.g. SqlDataReader, OleDbDataReader) provides a forward-only, read-only stream of rows from a connected data source — fast and memory-light because it does not load everything at once.",
                },
                {
                  type: "list",
                  items: [
                    "Methods: Read() advances to the next row and returns false at the end; NextResult() moves to the next result set; GetString(i)/GetInt32(i)/GetValue(i) read typed values; IsDBNull(i) checks for NULL; GetOrdinal(name) finds a column index; Close() releases the reader.",
                    "Properties: FieldCount (number of columns), HasRows (whether any rows exist), IsClosed (whether it is closed), RecordsAffected (rows changed by a non-query), and the indexer this[name] or this[index] for the current row's values.",
                  ],
                },
                {
                  type: "code",
                  text: `using (SqlConnection conn = new SqlConnection(connStr))
using (SqlCommand cmd = new SqlCommand("SELECT Name, Marks FROM student", conn))
{
    conn.Open();
    using (SqlDataReader reader = cmd.ExecuteReader())
    {
        while (reader.Read())
        {
            string name = reader.GetString(0);      // by ordinal
            int marks = reader.GetInt32(reader.GetOrdinal("Marks"));
            Console.WriteLine(name + " -> " + marks);
        }
    }
}`,
                },
              ],
            },
            {
              label: "(b)",
              marks: 8,
              prompt:
                "Compare data access using the ADODC data control and writing ADO/ADO.NET code. List TWO advantages of using code over ADODC.",
              answer: [
                {
                  type: "list",
                  items: [
                    "ADODC is a visual, wizard-driven control dragged onto a form; you set properties and bind controls, writing little or no code — quick for simple, single-form applications.",
                    "ADO/ADO.NET code creates Connection, Command, DataAdapter and DataSet objects programmatically — more code, but full control over queries, parameters and error handling.",
                    "ADODC keeps the connection open and is tied to a designer; code-based access supports the disconnected model and scales to multi-tier applications.",
                  ],
                },
                {
                  type: "list",
                  items: [
                    "Advantage 1 — Greater control and flexibility: you can customise every connection, command, transaction and error-handling path.",
                    "Advantage 2 — Better maintainability, reuse and scalability: data-access code can be packaged in reusable classes/layers rather than tied to a form designer, and it is easier to test and version.",
                  ],
                },
              ],
            },
            {
              label: "(c)",
              marks: 6,
              prompt:
                "A database in drive C: named student administration.mdb is in a directory named registration system. Using ADO.NET, declare, initiate and open the Connection and DataSet objects, using a table named student with all fields selected.",
              answer: [
                {
                  type: "p",
                  text: "An .mdb file is a Microsoft Access database, so the OleDb provider is used. Spaces in the path are fine because the path is inside the connection string. Take care to escape the backslashes in a C# string (use a verbatim string).",
                },
                {
                  type: "code",
                  text: `using System.Data;
using System.Data.OleDb;

class Program
{
    static void Main()
    {
        // 1. Declare the connection string (Access provider + file path)
        string connStr =
            @"Provider=Microsoft.Jet.OLEDB.4.0;" +
            @"Data Source=C:\\registration system\\student administration.mdb";

        // 2. Instantiate (declare + initiate) the Connection object
        OleDbConnection conn = new OleDbConnection(connStr);

        // 3. Open the connection
        conn.Open();

        // 4. Instantiate a DataSet and fill it with all columns of table 'student'
        OleDbDataAdapter da =
            new OleDbDataAdapter("SELECT * FROM student", conn);
        DataSet ds = new DataSet();
        da.Fill(ds, "student");

        // ... use ds.Tables["student"] ... then:
        conn.Close();
    }
}`,
                },
                {
                  type: "note",
                  text: "Marks: correct provider/path, OleDbConnection instantiated, Open() called, DataSet created and filled with SELECT * FROM student.",
                },
              ],
            },
          ],
          guide: [
            "(a) both methods and properties with correct roles; Read()/GetValue()/FieldCount/HasRows are essentials.",
            "(b) a true comparison plus two distinct advantages of code.",
            "(b) second part: OleDb provider (Access), valid path, Open(), DataSet filled from student.",
          ],
        },

        /* --------------------------- Question 5 ------------------------- */
        {
          n: "Question 5",
          title: "Polymorphism, data-aware controls, data objects and SQL DDL",
          marks: 20,
          parts: [
            {
              label: "(a)",
              marks: 4,
              prompt: "Briefly illustrate how polymorphism is achieved in C#.NET.",
              answer: [
                {
                  type: "p",
                  text: "Polymorphism — 'one interface, many forms' — is achieved in two ways: compile-time (method overloading, resolved by the compiler) and run-time (method overriding with virtual/override, resolved by dynamic dispatch).",
                },
                {
                  type: "code",
                  text: `// Compile-time polymorphism: overloading
class Printer
{
    public void Print(int x)    => Console.WriteLine("int " + x);
    public void Print(string s) => Console.WriteLine("string " + s);
}

// Run-time polymorphism: overriding
class Shape { public virtual double Area() => 0; }
class Circle : Shape
{
    public double R;
    public override double Area() => Math.PI * R * R;
}

Shape s = new Circle { R = 2 };
Console.WriteLine(s.Area());   // Circle.Area runs at run time`,
                },
              ],
            },
            {
              label: "(b)",
              marks: 2,
              prompt: "Explain the work of any data-aware control.",
              answer: [
                {
                  type: "p",
                  text: "A data-aware (data-bound) control is automatically linked to a data source and displays or edits that data without manual code for each value. For example, a DataGridView bound via its DataSource property shows all rows and columns of a DataTable and lets the user edit them, propagating changes back to the underlying data.",
                },
              ],
            },
            {
              label: "(c)",
              marks: 8,
              prompt: "Discuss any FOUR data-access objects used in C#.NET.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Connection (SqlConnection/OleDbConnection) — opens and manages the session link to the data source; must be opened before commands run and closed/disposed afterwards.",
                    "Command (SqlCommand) — holds and executes a SQL statement or stored procedure against the connection; supports parameters to prevent SQL injection, and ExecuteReader/ExecuteNonQuery/ExecuteScalar.",
                    "DataAdapter (SqlDataAdapter) — bridges the disconnected DataSet and the data source; Fill() loads data and Update() writes inserts, updates and deletes back.",
                    "DataReader (SqlDataReader) — provides a fast, forward-only, read-only stream of rows for connected, read-heavy scenarios.",
                    "DataSet / DataTable — an in-memory, disconnected representation of data that can hold multiple tables and relations and be bound to controls.",
                  ],
                },
              ],
            },
            {
              label: "(d)",
              marks: 6,
              prompt:
                "Study the table structures given, then write SQL statements to create the tables.",
              answer: [
                {
                  type: "note",
                  text: "The table image in the original paper is partly ambiguous in the scan. A sensible relational interpretation of the four tables (Course, Student, Fees, Fee Payment) is used below — state your assumption in an exam if the diagram is unclear.",
                },
                {
                  type: "code",
                  text: `CREATE TABLE Course (
    Fcode      VARCHAR(10) PRIMARY KEY,
    Oname      VARCHAR(50) NOT NULL       -- course name
);

CREATE TABLE Student (
    Admin      VARCHAR(10) PRIMARY KEY,   -- admission number
    Fname      VARCHAR(50) NOT NULL,      -- full name
    Fcode      VARCHAR(10),
    FOREIGN KEY (Fcode) REFERENCES Course(Fcode)
);

CREATE TABLE Fees (
    Fcode      VARCHAR(10) PRIMARY KEY,
    Name       VARCHAR(50) NOT NULL,
    Amount     DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (Fcode) REFERENCES Course(Fcode)
);

CREATE TABLE FeePayment (
    Rptno      VARCHAR(10) PRIMARY KEY,   -- receipt number
    Admin      VARCHAR(10) NOT NULL,
    Fcode      VARCHAR(10) NOT NULL,
    Date       DATE NOT NULL,
    AmountPaid DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (Admin) REFERENCES Student(Admin),
    FOREIGN KEY (Fcode) REFERENCES Course(Fcode)
);`,
                },
                {
                  type: "note",
                  text: "Marks: all four tables created, primary keys chosen sensibly, data types appropriate, and foreign keys linking Student/Fees/FeePayment to Course and Student.",
                },
              ],
            },
          ],
          guide: [
            "(a) both forms of polymorphism (overloading + virtual/override) with a code illustration.",
            "(b) one data-aware control correctly described (binding shown).",
            "(c) four data-access objects, each with a correct role.",
            "(d) valid CREATE TABLE statements with keys; accept any reasonable interpretation of the diagram.",
          ],
        },
      ],
    },
  ],
};

var EXAM_SOURCES = [
  {
    label:
      "CIT 3252 Application Programming — Meru University of Science and Technology (public past paper, PDF)",
    url: "https://exampapers.must.ac.ke/wp-content/uploads/2023/03/CIT-3252-APPLICATION-PROGRAMMING.pdf",
  },
  {
    label:
      "Original (paywalled) BIT 2323 document referenced by the user — Scribd",
    url: "https://www.scribd.com/document/1075612242/BIT-2323-Application-Programming-II-Year-III-Semester-II-2019",
  },
];
