# Ideas :
    - for the admin dashboard, you can add like a feature in the side bar or something, for the super admin to pick a school, once he does you set the current school to that in tha uth store, and now the super admin can view its teachers, classes, students, subjects etc without any headaches or any extra logic needed.
    - you can make a feature for the admin to create a link that ll send to the teachers supervising in his school in order to register themself instead of having to insert them by himself, the link can expire after a certain amount of time



## TODO next :
    - add api for the view by majors, an api to list all classrooms provisioned to each exam within a major in the current term
    - then add the diplay of exams for the teacher, i think it s better to make a the view as a calendar just like the classroom
    - afterwards you need to make the front so that you make sense of what you made overall  



    // pre-miggration-to-server-app
    - implement the view by majors and electives exams besides the teachers and classrooms, look into your papers to see what you landed on b4 in term of view


## TODO Technical :
    - lock all date timezone to utc+1 for tunis 
    - nest the school routers in apps/server, so auth and canAccessSchool are set once on the router instead of on each route (15 routes today, forgetting it on one leaves it open to any logged-in user). the urls don't change
        - add addSubRouter() and a router level middleware option to CustomRouter
        - structure: /schools/:schoolId (auth + canAccessSchool) -> classrooms -> exam-sessions, exam-sessions -> supervisions, teachers -> supervisions
        - the shared check uses canRead for GET and canUpdate for the rest
        - auth needs to be an option of CustomRouter, not just a router.use(), because it also types req.user and marks the route as protected in the docs
        - routes are added to the docs when they are defined, before the router knows its parent, so addSubRouter has to delay that (then no more full path in each router)
        - keep the school's own routes (/schools/me, create, list...) in their current router, mounted first, outside of the shared check
        - keep userRoles on each route
        - add a one line comment on top of each nested router saying who can access it
        - to check: openapi.json should be the same before and after



## Make a true mini test 
    - to test out if your algo afterwards really owrking you can give your context to the chat , with the module and exam, and tell it to give you precise number of teaacher with their data/classroom with their data and exams that should provisson and the result of the scheduling in a way that if the lago is correct it has to come up with that result and tell it to make a small test case like few exams and few teachers to not overwhelm the it 