      
// import {ArrowRight} from "lucide-react"
import RightCardContent from "./RightCardContent"
      
const RightCard = (props) => {
  return (
    <div className='shrink-0 relative h-full w-90 overflow-hidden rounded-3xl'>

        <img className="absolute inset-0 w-full h-full object-cover object-center"  src={props.img} alt="" />

        <RightCardContent tag={props.tag} id={props.id} color={props.color} intro={props.intro}/>

      </div>

  )
}

export default RightCard