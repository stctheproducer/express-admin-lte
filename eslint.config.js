import { configApp } from '@adonisjs/eslint-config'
import { globalIgnores } from 'eslint/config'

export default configApp([globalIgnores(['src/public/'])])
