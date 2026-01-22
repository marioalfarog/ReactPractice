import { Component } from "react";

class ErrorBoundary extends Component {
  constructor() {
    super();
    this.state = { hasError: false };
  }
  componentDidMount(error) {
    console.log(error)
    this.setState({ hasError: true });
  }

  render() {
    if (this.state.hasError) {
      return <p>Something went worng!</p>;
    } else {
      return this.props.children;
    }
  }
}

export default ErrorBoundary;
