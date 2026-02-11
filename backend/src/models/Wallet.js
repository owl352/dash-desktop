export class Wallet {
  walletId
  network
  label
  encryptedMnemonic

  constructor (walletId, network, label, encryptedMnemonic) {
    this.walletId = walletId
    this.network = network
    this.label = label
    this.encryptedMnemonic = encryptedMnemonic
  }

  // eslint-disable-next-line
  static fromRow ({ wallet_id, label, network, encrypted_mnemonic }) {
    return new Wallet(wallet_id, network, label, encrypted_mnemonic)
  }
}
