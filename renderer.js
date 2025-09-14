
document.addEventListener('DOMContentLoaded', () => {
  const updateInfo = document.getElementById('update-info');

  if (window.electronAPI) {
    window.electronAPI.receive('update_available', () => {
      updateInfo.innerText = 'A new update is available. Downloading...';
    });

    window.electronAPI.receive('update_downloaded', () => {
      updateInfo.innerText = 'Update downloaded. It will be installed on quit. Restart now?';
      const restartButton = document.createElement('button');
      restartButton.innerText = 'Restart';
      restartButton.addEventListener('click', () => {
        window.electronAPI.send('restart_app');
      });
      updateInfo.appendChild(restartButton);
    });
  }
});
