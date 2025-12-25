import React from 'react'
import Card from './Components/card.jsx'
import User from './Components/User.jsx'
const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/046/861/647/non_2x/google-logo-transparent-background-free-png.png",
    companyName: "Google",
    datePosted: "3 days ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$62/hr",
    location: "Mountain View, USA"
  },
  {
    brandLogo: "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
    companyName: "Meta",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
    companyName: "Amazon",
    datePosted: "1 day ago",
    post: "Backend Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2017/02/Apple-Logosu.png",
    companyName: "Apple",
    datePosted: "4 days ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://www.logo.wine/a/logo/Microsoft_Store/Microsoft_Store-Logo.wine.svg",
    companyName: "Microsoft",
    datePosted: "2 days ago",
    post: "Cloud Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
    companyName: "Netflix",
    datePosted: "6 days ago",
    post: "Data Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://www.tramatm.com/_next/image?url=https%3A%2F%2Ftrama-static.s3.eu-central-1.amazonaws.com%2Fimages%2Fhall-of-fame%2FTM1%2FTM1-12.png&w=3840&q=75",
    companyName: "Tesla",
    datePosted: "8 hours ago",
    post: "Machine Learning Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$75/hr",
    location: "Fremont, USA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/050/733/667/large/nvidia-logo-animation-free-video.jpg",
    companyName: "NVIDIA",
    datePosted: "7 days ago",
    post: "AI Research Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://platform.theverge.com/wp-content/uploads/sites/2/2025/02/openai-old-logo.png?quality=90&strip=all&crop=7.8125%2C0%2C84.375%2C100&w=2400",
    companyName: "OpenAI",
    datePosted: "2 days ago",
    post: "Research Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://i.pinimg.com/736x/56/3a/a2/563aa2189ef92dc242a7db5b91078804.jpg",
    companyName: "Adobe",
    datePosted: "10 days ago",
    post: "Full Stack Developer",
    tag1: "Part-time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "San Jose, USA"
  }
];
    console.log(jobOpenings);

  return (
    <div className='parent'>
      {jobOpenings.map(function (elem, idx) {
        return <div key={idx}>
          <Card company={elem.companyName} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} brandLogo={elem.brandLogo} pay={elem.pay} tag2={elem.tag2} location={elem.location} />
        </div>
      })} 
    </div>
  )
}

export default App
