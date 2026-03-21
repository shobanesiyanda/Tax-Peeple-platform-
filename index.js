
import Link from 'next/link'
import Layout from '../components/Layout'

export default function Home(){

return(
<Layout>

<h1 style={{fontSize:'48px',fontWeight:'bold'}}>Tax Peeple</h1>
<p style={{marginTop:'10px',opacity:0.7}}>Compliance infrastructure for SMEs</p>

<div style={{marginTop:'40px',display:'flex',gap:'20px'}}>

<Link href='/dashboard'>
<button style={{padding:'14px 22px'}}>Dashboard Demo</button>
</Link>

<Link href='/funnel'>
<button style={{padding:'14px 22px'}}>Start Funnel</button>
</Link>

</div>

<div style={{marginTop:'60px'}}>
<h2>Services</h2>

<ul style={{marginTop:'20px'}}>
<li>Company Registration</li>
<li>Tax Compliance Status</li>
<li>VAT Registration</li>
<li>Annual Returns</li>
<li>Beneficial Ownership</li>
</ul>

</div>

</Layout>
)
}
