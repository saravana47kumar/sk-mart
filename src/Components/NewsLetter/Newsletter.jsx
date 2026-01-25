import './Newsletter.css'
const Newsletter = () => {
  return (
    <div className='newsletter'>
      <h1>Get Exclusive Offeers On Your E-mail</h1>
      <p>Subscribe to our newletter and stay updated</p>
      <div>
        <input type='email' placeholder='YOUR Email id'/>
        <button>Subscribe</button>
      </div>
    </div>
  )
}

export default Newsletter
