

export default function Teamcard( {Name, Role, img1}) {
  return (
   <>
   
    <div className="team-card">
             <img src={img1} className="team-image" alt="team" />
             <h3 className="team-name">{Name}</h3>
             <p className="team-role">{Role}</p>
   
             <div className="social-row">
               <span>FB</span>
               <span>TW</span>
               <span>IG</span>
                <span>SP</span>
             </div>
           </div>
   </>
   )}