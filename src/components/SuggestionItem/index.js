// Write your code here
import './index.css'

const SuggestionItem = props => {
  const {suggestionDetails, suggestionClick} = props
  const {id, suggestion} = suggestionDetails
  const onClicked = () => {
    suggestionClick(id)
  }

  return (
    <li className="suggestion-item">
      <p className="search-item">{suggestion}</p>
      <button type="button" onClick={onClicked}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          className="arrow-icon"
        />
      </button>
    </li>
  )
}
export default SuggestionItem
