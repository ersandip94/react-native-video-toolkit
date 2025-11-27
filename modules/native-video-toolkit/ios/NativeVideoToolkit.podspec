Pod::Spec.new do |s|
  s.name           = 'NativeVideoToolkit'
  s.version        = '1.0.0'
  s.summary        = 'Native Video Toolkit for iOS'
  s.description    = 'A sample project description'
  s.author         = 'Sandip Chaulagain'
  s.homepage       = 'https://github.com/ersandip94/react-native-video-toolkit-sample'
  s.platforms      = {
    :ios => '15.1',
    :tvos => '15.1'
  }
  s.source         = { git: '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  # Swift/Objective-C compatibility
  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift,hpp,cpp}"
end
