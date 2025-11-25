# TODO: Add Bottom Tab Navigation Bar

- [ ] Create navigation/MainTabNavigator.tsx
  - Implement bottom tab navigator with tabs: Home, Profile, Settings, About
  - Use createBottomTabNavigator from @react-navigation/bottom-tabs
  - Add tab screen components for each tab

- [ ] Modify App.tsx
  - Import and use MainTabNavigator for main app screens instead of individual stack screens
  - Keep Login and Signup as stack screens
  - Setup navigation container with stack navigator including Login, Signup and MainTabNavigator

- [ ] Test navigation flows
  - Switching tabs works correctly
  - Login and Signup flows remain unaffected

- [ ] Optional enhancements
  - Add icons/labels to tabs
  - Add stack navigators within tab screens if needed
