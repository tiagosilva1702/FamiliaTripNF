# Divisão da confra

App web para dividir os gastos da confra entre os integrantes. Cada nota é dividida igualmente entre quem está marcado nela, e cada pessoa tem um check de Pago. Os dados ficam no Firebase (Firestore), então todos que abrirem o link veem e alteram a mesma lista.

## Arquivos

- `index.html`: o app.
- `firebase.js`: conexão com o Firestore.
- `firebase-config.js`: configuração do seu projeto Firebase (preencher).
- `firestore.rules`: regras de acesso do banco (colar no console do Firebase).

## Configuração

1. Crie um projeto em https://console.firebase.google.com (o Google Analytics pode ficar desligado).
2. Em Build > Firestore Database, clique em Criar banco de dados, escolha a região `southamerica-east1 (São Paulo)` e o modo de produção.
3. Na aba Regras do Firestore, apague o conteúdo, cole o conteúdo de `firestore.rules` e clique em Publicar.
4. Em Configurações do projeto > Seus apps, adicione um App da Web (ícone `</>`), copie o objeto `firebaseConfig` e cole em `firebase-config.js`.
5. No GitHub, em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
6. Abra o link do Pages e clique em "Importar a lista atual" para trazer os integrantes e itens avulsos já cadastrados.

Itens novos das notas fiscais são adicionados no array `NOTAS` dentro de `index.html`.
