export type Severity = "high" | "medium" | "low";
export type Category = "bug" | "security" | "performance" | "suggestion";

export interface Review {
  id: string;
  title: string;
  severity: Severity;
  category: Category;
  explanation: string;
  fix: string;
  line?: number;
}

export const SAMPLE_CODE = `import sqlite3

def login(username, password):
    conn = sqlite3.connect("users.db")
    cursor = conn.cursor()
    # Build query
    query = "SELECT * FROM users WHERE name='" + username + "' AND pw='" + password + "'"
    cursor.execute(query)
    user = cursor.fetchone()

    API_KEY = "sk-prod-9f8e7d6c5b4a3210"

    results = []
    for i in range(len(user)):
        for j in range(len(user)):
            results.append(user[i])

    data = fetch_remote(API_KEY)
    return user
`;

export function generateMockReviews(): Review[] {
  return [
    {
      id: "r1",
      title: "SQL Injection vulnerability",
      severity: "high",
      category: "security",
      line: 7,
      explanation:
        "User input is concatenated directly into a SQL query, allowing attackers to inject arbitrary SQL and bypass authentication or exfiltrate data.",
      fix: "Use parameterized queries: cursor.execute(\"SELECT * FROM users WHERE name=? AND pw=?\", (username, password))",
    },
    {
      id: "r2",
      title: "Hardcoded API key / credential",
      severity: "high",
      category: "security",
      line: 11,
      explanation:
        "Secrets committed to source code can leak via version control and grant unauthorized access to production systems.",
      fix: "Load secrets from environment variables: API_KEY = os.environ['API_KEY'] and add the value to a secret manager.",
    },
    {
      id: "r3",
      title: "Missing error handling around external call",
      severity: "medium",
      category: "bug",
      line: 18,
      explanation:
        "fetch_remote may raise network exceptions which will crash the request. The DB connection is also never closed.",
      fix: "Wrap external IO in try/except, use a context manager for the connection, and return a typed error response.",
    },
    {
      id: "r4",
      title: "Inefficient O(n²) loop",
      severity: "medium",
      category: "performance",
      line: 13,
      explanation:
        "Nested loops over the same collection cause quadratic complexity and duplicate appends. This degrades quickly with larger inputs.",
      fix: "Replace with a single comprehension: results = list(user) — or eliminate the loop entirely if the data is unused.",
    },
    {
      id: "r5",
      title: "Storing passwords in plaintext",
      severity: "high",
      category: "security",
      explanation:
        "Comparing raw passwords implies they are stored unhashed in the database, violating OWASP guidelines.",
      fix: "Store bcrypt/argon2 hashes and verify with a constant-time compare function.",
    },
    {
      id: "r6",
      title: "Unused variable `data`",
      severity: "low",
      category: "suggestion",
      line: 18,
      explanation: "The variable `data` is assigned but never used, indicating dead code or a forgotten return value.",
      fix: "Remove the assignment or include `data` in the return payload if it is needed downstream.",
    },
    {
      id: "r7",
      title: "Function lacks type hints and docstring",
      severity: "low",
      category: "suggestion",
      explanation: "Missing types and documentation make the API harder to use and harder to statically analyze.",
      fix: "Add type hints (def login(username: str, password: str) -> User | None) and a short docstring.",
    },
  ];
}
