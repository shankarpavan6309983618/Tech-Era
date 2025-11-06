import {Component} from 'react'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'
import Header from '../Header'
import './index.css'

const apiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class CourseItemDetails extends Component {
  state = {status: apiStatus.initial, course: {}}

  componentDidMount() {
    this.getCourseDetails()
  }

  getCourseDetails = async () => {
    this.setState({status: apiStatus.loading})
    const {match} = this.props
    const {id} = match.params
    const response = await fetch(`https://apis.ccbp.in/te/courses/${id}`)

    if (response.ok) {
      const data = await response.json()
      const courseDetails = data.course_details
      const updatedData = {
        id: courseDetails.id,
        name: courseDetails.name,
        imageUrl: courseDetails.image_url,
        description: courseDetails.description,
      }
      this.setState({course: updatedData, status: apiStatus.success})
    } else {
      this.setState({status: apiStatus.failure})
    }
  }

  renderCourseDetails = () => {
    const {course} = this.state
    const {name, imageUrl, description} = course

    return (
      <div className="course-details-container">
        <img src={imageUrl} alt={name} className="course-img" />
        <div>
          <h1>{name}</h1>
          <p>{description}</p>
        </div>
      </div>
    )
  }

  render() {
    const {status} = this.state

    return (
      <>
        <Header />
        <div className="course-item-container">
          {status === apiStatus.loading && <LoaderView />}
          {status === apiStatus.success && this.renderCourseDetails()}
          {status === apiStatus.failure && (
            <FailureView onRetry={this.getCourseDetails} />
          )}
        </div>
      </>
    )
  }
}

export default CourseItemDetails
