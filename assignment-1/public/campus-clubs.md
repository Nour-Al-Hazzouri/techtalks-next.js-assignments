# 2. Campus Clubs

A university student council wants one website for its clubs: Robotics, Debate, Photography and Hiking. `/clubs` lists them, and each club lives at its own short name, like `/clubs/robotics`. Inside a club, a banner with the club's name and three tabs (_About_, _Events_, _Members_) stays at the top while students switch tabs. Each event opens its own page, for example `/clubs/robotics/events/3`. A club that doesn't exist shows _"Club not found"_.

`/login` and `/register` share the same look: the council logo above a centered card, without the site navbar.

Council members manage everything from `/admin`, `/admin/clubs` and `/admin/events`, which share an admin sidebar. Only logged-in members can open them, and a member who is already logged in and opens `/login` goes straight to `/admin`.

> Build the Campus Clubs website.
