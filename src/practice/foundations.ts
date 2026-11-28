import type { Family } from './types';
import { foundationsBasicsIntegers } from './foundationsBasicsIntegers';
import { foundationsBasicsAlgebra } from './foundationsBasicsAlgebra';
import { foundationsBasicsFunctions } from './foundationsBasicsFunctions';
import { foundationsGeometry } from './foundationsGeometry';
import { foundationsAnalysisOne } from './foundationsAnalysisOne';
import { foundationsAnalysisTwo } from './foundationsAnalysisTwo';
import { foundationsLinear } from './foundationsLinear';

export const foundations: Family[] = [
  ...foundationsBasicsIntegers,
  ...foundationsBasicsAlgebra,
  ...foundationsBasicsFunctions,
  ...foundationsGeometry,
  ...foundationsAnalysisOne,
  ...foundationsAnalysisTwo,
  ...foundationsLinear,
];
