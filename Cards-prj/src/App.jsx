import React from 'react'
import Card from './components/Card'
import User from './components/User'


const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.Y6izsUyXDQFWFes1HgnU6gHaI4?w=2000&h=2400&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hour",
    location: "Mountain View, USA"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.AuggztWv8Hwzt2zjbJcztAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Amazon",
    datePosted: "2 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://crystalpng.com/wp-content/uploads/2025/02/meta_logo-768x768.png",
    companyName: "Meta",
    datePosted: "10 days ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$55/hour",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.yxCF-TyKqX2bK6McdDGiNQHaHa?w=1536&h=1536&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Apple",
    datePosted: "3 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$75/hour",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://cdn.dribbble.com/users/9378043/screenshots/16832559/media/10b207c918d604662e088308d16b366d.png",
    companyName: "Netflix",
    datePosted: "10 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hour",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://th.bing.com/th/id/R.335cd8bc3aa320faebeb07370745eb04?rik=97K4kXzrSqmuyA&riu=http%3a%2f%2fstorage.googleapis.com%2fcloud-profile%2fU5MDElrDQsR_jR1GQoyaYgIAFml805PIBGD_OMSN1G8_lpicture-14dbbdb69ef&ehk=3qqYVTU4M3%2bJ4Oi%2bpwTi9tlrut8ITK68fl19UlmSU7E%3d&risl=&pid=ImgRaw&r=0",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$72/hour",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://th.bing.com/th/id/R.9b56abdfcf6da4438014dd4d4eeaeabf?rik=3c8iKsPVIfLYJw&riu=http%3a%2f%2fpngimg.com%2fuploads%2ftesla_logo%2ftesla_logo_PNG19.png&ehk=v42J%2bn3aTLzgJo0Kgz9SBWcAdW1HniRPVfXzKUTDh3c%3d&risl=&pid=ImgRaw&r=0",
    companyName: "Tesla",
    datePosted: "1 week ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hour",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://latestlogo.com/wp-content/uploads/2024/01/openai-icon.png",
    companyName: "OpenAI",
    datePosted: "6 days ago",
    post: "AI Research Assistant",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$60/hour",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://www.liblogo.com/img-logo/or262o447-oracle-logo-oracle-logo-for-website-.png",
    companyName: "Oracle",
    datePosted: "8 days ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.ugIwkbQfGoLfYGX-lUQrbQHaHa?w=2000&h=2000&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Adobe",
    datePosted: "9 weeks ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$50/hour",
    location: "New Delhi, India"
  }
];

  return (
    <div className='parent'>
      {/* {jobOpenings.map(function(elem){
        return <Card brandLogo={elem.brandLogo} companyName={elem.companyName} datePosted={elem.datePosted}  post={elem.post}  tag1={elem.tag1}  tag2={elem.tag2} pay={elem.pay} location={elem.location}  />
      })} */}
      
      
   <Card />
   <Card />
   <Card />
      
    </div>
  )
}

export default App
