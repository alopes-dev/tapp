// Make styled-components' `theme` prop strongly typed as our AppTheme.
import 'styled-components/native'
import { AppTheme } from './index'

declare module 'styled-components/native' {
  export interface DefaultTheme extends AppTheme {}
}
