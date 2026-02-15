function App() {
  return (
    <div
      style={{
        fontFamily: "Arial",
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          backgroundColor: "#1f5f8b",
          color: "white",
          padding: "15px",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        Expense Tracker
      </div>

      <div style={{ maxWidth: "600px", margin: "30px auto" }}>
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Add Income</h2>
          <input
            type="text"
            placeholder="Income Title"
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />
          <input
            type="number"
            placeholder="Amount"
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />
          <button style={{ padding: "8px 12px" }}>Add Income</button>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Add Expense</h2>
          <input
            type="text"
            placeholder="Expense Title"
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />
          <input
            type="number"
            placeholder="Amount"
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />
          <button style={{ padding: "8px 12px" }}>Add Expense</button>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h2>All Transactions</h2>

          <div
            style={{
              backgroundColor: "#e6f7ee",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "6px",
            }}
          >
            <div>+ Rs. 50000</div>
            <div>Salary</div>
            <button style={{ marginTop: "5px" }}>Delete</button>
          </div>

          <div
            style={{
              backgroundColor: "#fdecea",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "6px",
            }}
          >
            <div>- Rs. 3000</div>
            <div>Groceries</div>
            <button style={{ marginTop: "5px" }}>Delete</button>
          </div>

          <div
            style={{
              backgroundColor: "#fdecea",
              padding: "12px",
              borderRadius: "6px",
            }}
          >
            <div>- Rs. 1500</div>
            <div>Electricity Bill</div>
            <button style={{ marginTop: "5px" }}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
