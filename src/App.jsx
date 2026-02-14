import { useState } from "react";
import "./App.css";

function InputField({ label, type, value, onChange }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input type={type} value={value} onChange={onChange} />
    </div>
  );
}

function SignIn({ switchMode }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="card">
      <h2>Sign In</h2>

      <InputField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <InputField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={() => alert("Signed in as " + email)}>
        Login
      </button>

      <p className="switch">
        Don't have an account?
        <span onClick={switchMode}> Sign Up</span>
      </p>
    </div>
  );
}

function SignUp({ switchMode }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="card">
      <h2>Sign Up</h2>

      <InputField
        label="Name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <InputField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <InputField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={() => alert("Account created for " + name)}>
        Register
      </button>

      <p className="switch">
        Already have an account?
        <span onClick={switchMode}> Sign In</span>
      </p>
    </div>
  );
}

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="app">
      <header className="header">
        <h1>Authentication System</h1>
        <p>React Hooks | Sign In & Sign Up</p>
      </header>

      <div className="container">
        {isLogin ? (
          <SignIn switchMode={() => setIsLogin(false)} />
        ) : (
          <SignUp switchMode={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
}

export default App;
