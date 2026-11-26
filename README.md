# Meu Tom

Editor que usa seus exemplos, seu público e suas preferências para revisar mensagens em português. O perfil fica no armazenamento local do navegador quando você clica em Salvar. Limpar os dados do site também apaga o perfil. Em um navegador compartilhado, outras pessoas com acesso ao mesmo perfil de navegador podem vê-lo.

## Usar o ZIP

Extraia toda a pasta. No Windows com Python 3 instalado, abra Iniciar-Windows.cmd. Em Linux ou macOS, rode `python3 iniciar.py`. Mantenha a janela aberta enquanto usa o editor. Para encerrar, pressione Ctrl+C na janela do servidor.

Use um navegador com WebGPU e aceleração gráfica. O primeiro uso baixa os arquivos do modelo Qwen2.5-3B-Instruct via WebLLM. O ZIP contém o aplicativo e seu código, e o modelo é baixado separadamente. A inferência ocorre no dispositivo, sem chave de API. Verifique a revisão antes de usar.

## Publicar no GitHub Pages

Coloque os arquivos desta pasta na raiz de um repositório. Em Settings → Pages, escolha Deploy from a branch e selecione a branch principal e /(root). Distribua o endereço do Pages para acesso direto. O menu Code → Download ZIP permite baixar o projeto.

## Componentes

WebLLM 0.2.79, distribuído sob a licença incluída em WebLLM-LICENSE.txt. O modelo é distribuído separadamente pelo projeto mlc-ai no Hugging Face.
