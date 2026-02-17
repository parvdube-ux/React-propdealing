import React from 'react'
import Cards from './components/Cards'

const companies = [
  {
    "company": "Google",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png",
    "jobTitle": "Senior UI/UX Designer",
    "employmentType": "Part-time",
    "level": "Senior level",
    "salary": "$120/hr",
    "location": "Mumbai, India"
  },
  {
    "company": "Amazon",
    "logo": "https://icon-icons.com/download-file?file=https%3A%2F%2Fimages.icon-icons.com%2F2429%2FPNG%2F256%2Famazon_logo_icon_147320.png&id=147320&pack_or_individual=pack",
    "jobTitle": "Frontend Developer",
    "employmentType": "Full-time",
    "level": "Mid level",
    "salary": "$95/hr",
    "location": "Pune, India"
  },
  {
    "company": "Microsoft",
    "logo": "https://static.vecteezy.com/system/resources/thumbnails/027/127/473/small/microsoft-logo-microsoft-icon-transparent-free-png.png",
    "jobTitle": "Product Designer",
    "employmentType": "Full-time",
    "level": "Senior level",
    "salary": "$110/hr",
    "location": "Mumbai, India"
  },
  {
    "company": "Meta",
    "logo": "https://pngimg.com/uploads/meta/meta_PNG12.png",
    "jobTitle": "UX Researcher",
    "employmentType": "Contract",
    "level": "Senior level",
    "salary": "$105/hr",
    "location": "Gurgaon, India"
  },
  {
    "company": "Apple",
    "logo": "https://www.freeiconspng.com/uploads/apple-icon-4.png",
    "jobTitle": "UI Designer",
    "employmentType": "Full-time",
    "level": "Mid level",
    "salary": "$100/hr",
    "location": "Pune, India"
  },
  {
    "company": "Netflix",
    "logo": "https://pngimg.com/d/netflix_PNG8.png",
    "jobTitle": "Interaction Designer",
    "employmentType": "Full-time",
    "level": "Senior level",
    "salary": "$130/hr",
    "location": "Chennai, India"
  },
  {
    "company": "Adobe",
    "logo": "https://static.cdnlogo.com/logos/a/90/adobe.png",
    "jobTitle": "Visual Designer",
    "employmentType": "Part-time",
    "level": "Junior level",
    "salary": "$70/hr",
    "location": "Noida, India"
  },
  {
    "company": "Spotify",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    "jobTitle": "UX Designer",
    "employmentType": "Full-time",
    "level": "Mid level",
    "salary": "$90/hr",
    "location": "Delhi, India"
  },
  {
    "company": "Airbnb",
    "logo": "https://cdn.freebiesupply.com/images/large/2x/airbnb-logo.png",
    "jobTitle": "Product UI Designer",
    "employmentType": "Contract",
    "level": "Senior level",
    "salary": "$115/hr",
    "location": "Kolkata, India"
  },
  {
    "company": "Uber",
    "logo": "https://static.vecteezy.com/system/resources/thumbnails/050/816/820/small/uber-transparent-icon-free-png.png",
    "jobTitle": "UX Strategist",
    "employmentType": "Full-time",
    "level": "Senior level",
    "salary": "$125/hr",
    "location": "Delhi, India"
  }

]
const App = (props) => {
  return (
    <div className='flex flex-wrap'>
      {companies.map(function(elem){
        return <Cards company = {elem.company} logo = {elem.logo} jobTitle = {elem.jobTitle} employmentType = {elem.employmentType} level = {elem.level} salary ={elem.salary} location = {elem.location}/>
      })}
    </div>
  )
}

export default App
