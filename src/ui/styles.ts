import { assembleStyleFragments } from './styles/assemble'
import { foundationStyles } from './styles/foundation'
import { hostSurfaceStyles } from './styles/host-surfaces'
import { inspectorStyles } from './styles/inspector'
import { visualControlStyles } from './styles/visual-controls'
import { propertyStyles } from './styles/properties'
import { themeStyles } from './styles/theme'
import { libraryStyles } from './styles/library'
import { composerSvgStyles } from './styles/composer-svg'
import { guideStyles } from './styles/guides'
import { projectToolStyles, historyStyles } from './styles/project-tools'

// The host still receives one stylesheet. Fragment order preserves the existing
// global cascade across feature modules, including overlapping media queries.
export const THEME_STUDIO_CSS = assembleStyleFragments(
  foundationStyles,
  hostSurfaceStyles,
  inspectorStyles,
  propertyStyles,
  themeStyles,
  libraryStyles,
  composerSvgStyles,
  guideStyles,
  projectToolStyles,
  visualControlStyles,
  historyStyles,
)
