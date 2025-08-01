const express = require('express')
require('dotenv').config()
const app = express()
const port = process.env.PORT

const githubdata = {
  "login": "abhiishhekk",
  "id": 166213438,
  "node_id": "U_kgDOCeg3Pg",
  "avatar_url": "https://avatars.githubusercontent.com/u/166213438?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/abhiishhekk",
  "html_url": "https://github.com/abhiishhekk",
  "followers_url": "https://api.github.com/users/abhiishhekk/followers",
  "following_url": "https://api.github.com/users/abhiishhekk/following{/other_user}",
  "gists_url": "https://api.github.com/users/abhiishhekk/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/abhiishhekk/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/abhiishhekk/subscriptions",
  "organizations_url": "https://api.github.com/users/abhiishhekk/orgs",
  "repos_url": "https://api.github.com/users/abhiishhekk/repos",
  "events_url": "https://api.github.com/users/abhiishhekk/events{/privacy}",
  "received_events_url": "https://api.github.com/users/abhiishhekk/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Abhishek Kumar",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 13,
  "public_gists": 0,
  "followers": 1,
  "following": 1,
  "created_at": "2024-04-06T09:20:42Z",
  "updated_at": "2025-07-26T13:02:44Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req, res)=>{
  res.send('This is response');
})
app.get('/heading', (req, res)=>{
  res.send('<h1> this is heading</h1>');
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

app.get('/github', (req, res)=>{
  res.json(githubdata)
})