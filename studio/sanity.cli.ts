import {defineCliConfig} from 'sanity/cli'
import {dataset, projectId} from './project'

export default defineCliConfig({
  api: {projectId, dataset},
  // `npm run deploy` publishes the Studio at https://<studioHost>.sanity.studio
  studioHost: 'easyfix-appliance',
  deployment: {autoUpdates: true},
})
