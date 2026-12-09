import { useControls } from '../store'

const Buttons = () => {
  const { giveFeedback } = useControls()

  return (
    <div>
      <h2>give feedback</h2>
      <button onClick={() => giveFeedback('good')}>good</button>
      <button onClick={() => giveFeedback('neutral')}>neutral</button>
      <button onClick={() => giveFeedback('bad')}>bad</button>
    </div>
  )
}

export default Buttons
