import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

const LoaderView = () => (
  <div data-testid="loader" className="loader-container">
    <Loader type="TailSpin" color="#4656a1" height={50} width={50} />
  </div>
)

export default LoaderView
