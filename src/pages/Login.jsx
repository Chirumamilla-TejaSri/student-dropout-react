function Login() {
  return (
    <div className="login-container">
      
      <div className="login-left">
        <img src="https://i.imgur.com/7bKQ9Qp.png" alt="login" />
      </div>

      <div className="login-right">
        <h2>Login</h2>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <p className="forgot">Forget Password?</p>

        <button className="login-btn">Login</button>

        <p>Don’t have an account? Sign up</p>

        <button className="google-btn">Continue with Google</button>
        <button className="apple-btn">Continue with Apple</button>
      </div>

    </div>
  )
}

export default Login
