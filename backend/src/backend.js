import { createHomeFolder, getKnex, migrateKnex } from './utils.js'
import path from 'path'
import os from 'os'
import { HomeFolderName, StorageFilename } from './constants.js'
import Routes from './routes.js'
import { DashPlatformSDK } from 'dash-platform-sdk'
import { WalletController } from './controllers/WalletController.js'

export default {
  start: async () => {
    createHomeFolder()
    const knex = getKnex(path.join(os.homedir(), HomeFolderName, StorageFilename))
    await migrateKnex(knex, './backend/migrations')

    const sdk = new DashPlatformSDK()

    const walletController = new WalletController(knex, sdk)

    Routes(walletController)
  }
}
