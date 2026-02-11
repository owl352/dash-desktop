window.onload = async () => {
  const walletSelect = document.querySelector('#wallet-select')

  const mnemonicInput = document.querySelector('#mneminic-input')
  const mnemonicButton = document.querySelector('#mnemonic-btn')

  const privateKeyField = document.querySelector('#private-key')

  const walletSelectFn = async () => {
    if (walletSelect.value !== '') {
      const selectedId = walletSelect.value
      privateKeyField.innerHTML = await window.api.getIdentifierFromWalletByIndex(selectedId, 1, 1)
    }
  }

  const getWallets = async () => {
    const wallets = await window.api.getWalletsByNetwork('testnet')

    console.log(wallets)
    while (walletSelect.firstChild) {
      walletSelect.removeChild(walletSelect.lastChild)
    }

    for (const wallet of wallets) {
      const option = document.createElement('option')
      option.value = wallet.walletId
      option.innerHTML = wallet.walletId
      walletSelect.appendChild(option)
    }
  }

  await getWallets()
  await walletSelectFn()

  mnemonicButton.addEventListener('click', async () => {
    await window.api.saveWalletFromMnemonic(mnemonicInput.value, 'testnet')
    await getWallets()
    await walletSelectFn()
  })

  walletSelect.addEventListener('click', walletSelectFn)
}
