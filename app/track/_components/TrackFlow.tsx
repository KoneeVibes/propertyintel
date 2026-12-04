import { TrackSearch } from "./TrackSearch";
import { TrackStepper } from "./TrackStepper";




export function TrackFlow() {


  return (
      <div className="grid lg:grid-cols-[404px_1fr]">
        <TrackStepper />
        <div>
          <TrackSearch />
        </div>
      </div>
  );
}
