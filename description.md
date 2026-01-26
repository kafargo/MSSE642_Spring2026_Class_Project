## Software Project Description: Hiking Club

### Overview

Atlanta, GA is a major metropolitan city characterized by continual business growth and urban sprawl resulting in long commutes for most workers. While Atlanta has tourist attractions, it is not considered a "tourist destination." The climate and proximity to many national and state parks, as well as the Appalachian Trail foothills, make hiking a popular activity for residents and visitors. Atlanta is a place where it's nice to "get out of town to be in nature."

The Georgia Hiking Club (GHC) is a non-profit organization that allows members to participate in guided trips in Atlanta, the surrounding areas, and locations throughout the country and the world. The all-volunteer club does not have a physical office or salaried positions, but it does have officers who manage the club, including a CTO who manages the web server and web application. The club's budget comes from business sponsorships and an annual membership fee.

The Hiking Club Web Application is the core of the business. All business is conducted through the web app, and the club could not exist without it.

GHC appeals to all ages and fitness levels, so the hikes are diverse. Some hikes are for beginners, while others are for elite athletes. Hikes are rated for difficulty so that members can choose hikes that match their fitness level.

### Similarities to Meetup

On the surface, the Hiking Club operates similarly to Meetup and shares the following characteristics:

- **Trip leaders** (event organizers) post trips that members can sign up to attend. These trips can be local or anywhere in the world.
- **Types of trips:**
  - Most trips are free and located in Atlanta and the surrounding areas (less than a 3-hour drive).
  - Paid excursions to locations across the country and around the world.
- Any member can sign up for local (free) trips.
- Groups are limited to minimum and maximum numbers.
- **User categories:**
  - Regular members: can register for events and update their own profile.
  - Trip leaders: can post events and see details about members that are visible only to leaders.
  - Administrators: can make changes to all information stored in the system.

### Key Differences and Challenges

However, the similarities with Meetup end here. During an earlier iteration, the application design was similar to Meetup, but stakeholders noticed several problems that threatened the organization:

- Due to low-cost participation (most hikes are free and led by volunteers), events quickly filled up and had waiting lists. Members who registered often did not show up, resulting in events running below capacity, while members on the waiting list were locked out unnecessarily.
- Members signed up for events beyond their physical ability, causing issues for the group and, in some cases, creating safety concerns.
- Administrators needed the ability to ban members who did not follow club policies.
- Leaders had no visibility into existing medical conditions of participants that might require first aid during hikes.
- Members, trip leaders, and administrators log in via an authentication page using a username (email) and password. Complex passwords are not enforced, and the site has been hacked with brute force attacks.

### Application Features

The application keeps detailed information about members, particularly the history of events they have attended. For each event, leaders can mark each participant as "Finish", "Did not Finish", or "No Show." Leaders can also add notes about participants to help in screening for future events and reject event registrations as appropriate.

Member profiles include information about existing medical conditions and notes about performance (fitness level). The hiking club ensures that this information is kept confidential.

A payment portal assists in collecting money for membership dues. Members can pay through the portal, view their payment history, and see payment deadlines.

Money is also collected on the portal for select paid excursions. Trip leaders can run reports to determine which members did not meet payment deadlines, allowing them to drop members from trips, refund money already paid, and move someone from the waiting list to the event to replace a member who did not pay the fees by the deadline.

Leaders must have First Aid Training and an annual physical. Details of any conditions affecting leaders are also stored in the database.
