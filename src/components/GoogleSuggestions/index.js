// Write your code here
import {Component} from 'react'
import SuggestionItem from '../SuggestionItem'
import './index.css'

class GoogleSuggestions extends Component {
  state = {
    inputSearchClick: '',
  }

  onInputSearchChange = event => {
    this.setState({
      inputSearchClick: event.target.value,
    })
  }

  suggestionClick = id => {
    const {suggestionsList} = this.props
    const clickedItem = suggestionsList.find(each => each.id === id)
    this.setState({
      inputSearchClick: clickedItem.suggestion,
    })
  }

  render() {
    const {suggestionsList} = this.props
    const {inputSearchClick} = this.state
    const searchResults = suggestionsList.filter(each =>
      each.suggestion.toLowerCase().includes(inputSearchClick),
    )
    return (
      <div className="bg-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
          alt="google logo"
          className="google-logo"
        />
        <div className="main-container">
          <div className="input-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
              className="search-icon"
              alt="search icon"
            />
            <input
              type="search"
              value={inputSearchClick}
              placeholder="Search Google"
              onChange={this.onInputSearchChange}
              className="input-item"
            />
          </div>
          <ul className="suggestion-items">
            {searchResults.map(eachItem => (
              <SuggestionItem
                suggestionDetails={eachItem}
                key={eachItem.id}
                suggestionClick={this.suggestionClick}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default GoogleSuggestions
