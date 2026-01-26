## FrontEnd Web Server Requirements

The FrontEnd Web Server allows us to do the following:

### Guest Browsing

- Guests can see things that do not require a login.
- Main User Story: "I would like to see a listing of all of the available trips."

### Authentication

- Allow Member Client users (hiking club members) to authenticate.
- Allow Admin Client users (trip leaders and administrators) to authenticate.

### Authorization

- Allow logged in members to register for events.
- Allow logged in members to edit their own profile only.
- Allow trip leaders and administrators to post new events and perform additional admin functions (CRUD operations) and reporting.
- Allow trip leaders and administrators to see confidential information about members.
- Allow administrators to have access to the treasury portal where money is collected and distributed for paid events.

### Architecture

- should be self contained and deployable via a docker container
- should have a docker-compose file for easily spinning up the server locally
