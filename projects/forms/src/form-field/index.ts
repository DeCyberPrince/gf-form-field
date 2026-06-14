import { Hint as GFHint, Label as GFLabel } from './components'
import { Input as GFInput } from './directives'
import { FormField as GFFormField } from './form-field'

export { GFFormField, GFInput, GFLabel, GFHint }
export const GF_FORM_FIELD = [GFFormField, GFInput, GFLabel, GFHint] as const
