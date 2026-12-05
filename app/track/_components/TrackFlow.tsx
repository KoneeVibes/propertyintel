import { TrackSearch } from "./TrackSearch";
import { TrackStepper } from "./TrackStepper";




export function TrackFlow() {


  return (
      <div className="grid lg:grid-cols-[394px_1fr]">
        <TrackStepper />
       
          <TrackSearch />
     
      </div>
  );
}
