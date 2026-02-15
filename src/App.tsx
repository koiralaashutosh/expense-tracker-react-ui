function App() {
  const transactions = [
    { id: 1, type: "income", title: "Salary", amount: 50000 },
    { id: 2, type: "expense", title: "Groceries", amount: 3000 },
    { id: 3, type: "expense", title: "Electricity Bill", amount: 1500 },
  ];

  const boxStyle = {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  };

  const buttonStyle = {
    padding: "8px 14px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#1f5f8b",
    color: "white",
    cursor: "pointer",
  };

  return (
    <div
      style={{
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <div style={{ maxWidth: "600px", margin: "auto" }}>
        <h2 style={{ marginBottom: "20px" }}>Expense Tracker</h2>

        <div style={boxStyle}>
          <h3>Add Income</h3>
          <input type="text" placeholder="Income Title" style={inputStyle} />
          <input type="number" placeholder="Amount" style={inputStyle} />
          <button style={buttonStyle}>Add Income</button>
        </div>

        <div style={boxStyle}>
          <h3>Add Expense</h3>
          <input type="text" placeholder="Expense Title" style={inputStyle} />
          <input type="number" placeholder="Amount" style={inputStyle} />
          <button style={buttonStyle}>Add Expense</button>
        </div>

        <div style={boxStyle}>
          <h3>All Transactions</h3>

          {transactions.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #e0e0e0",
                borderRadius: "6px",
                padding: "12px",
                marginBottom: "10px",
                backgroundColor: item.type === "income" ? "#e6f7ee" : "#fdecea",
              }}
            >
              <div
                style={{
                  fontWeight: "bold",
                  color: item.type === "income" ? "#1b7f4b" : "#c0392b",
                }}
              >
                {item.type === "income" ? "+" : "-"} Rs. {item.amount}
              </div>

              <div style={{ marginBottom: "6px" }}>{item.title}</div>

              <button
                style={{
                  ...buttonStyle,
                  backgroundColor: "#777",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
