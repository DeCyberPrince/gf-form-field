import { Hint as GFHint, Label as GFLabel } from './components'
import {
  Error as GFError,
  Input as GFInput,
  Prefix as GFPrefix,
  Suffix as GFSuffix,
} from './directives'
import { FormField as GFFormField } from './form-field'

export { GFFormField, GFHint, GFInput, GFLabel, GFPrefix, GFSuffix, GFError }
export const GF_FORM_FIELD = [
  GFError,
  GFFormField,
  GFHint,
  GFInput,
  GFLabel,
  GFPrefix,
  GFSuffix,
] as const
