import {Component} from 'react'
import {Link} from 'react-router-dom'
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

class Home extends Component {
  state = {status: apiStatus.initial, courses: []}

  componentDidMount() {
    this.getCourses()
  }

  getCourses = async () => {
    this.setState({status: apiStatus.loading})
    const response = await fetch('https://apis.ccbp.in/te/courses')

    if (response.ok) {
      const data = await response.json()
      const updatedData = data.courses.map(each => ({
        id: each.id,
        name: each.name,
        logoUrl: each.logo_url,
      }))
      this.setState({courses: updatedData, status: apiStatus.success})
    } else {
      this.setState({status: apiStatus.failure})
    }
  }

  renderCourses = () => {
    const {courses} = this.state
    return (
      <div className="courses-container">
        <h1 className="heading">Courses</h1>
        <ul className="courses-list">
          {courses.map(each => (
            <Link
              to={`/courses/${each.id}`}
              key={each.id}
              className="course-link"
            >
              <li className="course-item">
                <img
                  src={each.logoUrl}
                  alt={each.name}
                  className="course-logo"
                />
                <p>{each.name}</p>
              </li>
            </Link>
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {status} = this.state

    return (
      <>
        <Header />
        <div className="home-container">
          {status === apiStatus.loading && <LoaderView />}
          {status === apiStatus.success && this.renderCourses()}
          {status === apiStatus.failure && (
            <FailureView onRetry={this.getCourses} />
          )}
        </div>
      </>
    )
  }
}

export default Home
