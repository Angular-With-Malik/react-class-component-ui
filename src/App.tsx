import { Component, ReactNode } from "react";
import Header from "./shared/template/Header";
import './app.css'

interface AppProps {

}

interface AppState {
  count: number
}

class App extends Component<AppProps, AppState> {

  constructor(props: {}) {
    super(props)
    this.state = {
      count: 0
    }
  }

  increment() {
    console.log('In Increment method ');
    this.setState({
      count: this.state.count + 1
    })
  }

  decrement() {
    console.log('In decrement method ');
    this.setState({
      count: this.state.count - 1
    })
  }

  render(): ReactNode {
    return (
      <>
        <div className="header-container">
          <Header />
        </div>

        <div className="m-4 p-4">
          <h2>{this.state.count}</h2>
          <br />
          <button className="btn btn-primary m-2"
            onClick={() => this.increment()}>
            +
          </button>
          <button className="btn btn-secondary m-2"
            onClick={() => this.decrement()}>
            -
          </button>
        </div>
      </>
    )
  }
}

export default App
