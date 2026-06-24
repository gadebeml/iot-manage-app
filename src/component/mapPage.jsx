import Geotracking from "../component/Geotracking";

export function ViewMap({latitude, longitude})
{

      return(
        <div align="center">   
           
               <Geotracking  latitude={latitude} longitude={longitude} />
        </div>
      )

}

