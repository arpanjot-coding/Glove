; SPDX-License-Identifier: MIT
Unicode True
RequestExecutionLevel user
SetCompressor /SOLID lzma

!include "MUI2.nsh"
!include "x64.nsh"

Name "Glove"
OutFile "${GLOVE_SETUP}"
InstallDir "$LOCALAPPDATA\Programs\Glove"
VIProductVersion "${GLOVE_VERSION}.0"
VIAddVersionKey "ProductName" "Glove"
VIAddVersionKey "CompanyName" "Glove contributors"
VIAddVersionKey "LegalCopyright" "Copyright 2026 Glove contributors"
VIAddVersionKey "FileDescription" "Glove Setup for Windows"
VIAddVersionKey "FileVersion" "${GLOVE_VERSION}"
VIAddVersionKey "ProductVersion" "${GLOVE_VERSION}"

!define MUI_ICON "..\assets\glove.ico"
!define MUI_UNICON "..\assets\glove.ico"
!define MUI_ABORTWARNING
!define MUI_FINISHPAGE_RUN "$INSTDIR\Glove.exe"
!define GLOVE_UNINSTALL_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Glove"
!define GLOVE_SETUP_MUTEX "Local\Glove.Setup"
!define MUI_LANGDLL_ALLLANGUAGES
!define MUI_LANGDLL_REGISTRY_ROOT HKCU
!define MUI_LANGDLL_REGISTRY_KEY "${GLOVE_UNINSTALL_KEY}"
!define MUI_LANGDLL_REGISTRY_VALUENAME "InstallerLanguage"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!insertmacro MUI_LANGUAGE "Arabic"
!insertmacro MUI_LANGUAGE "German"
!insertmacro MUI_LANGUAGE "Spanish"
!insertmacro MUI_LANGUAGE "French"
!insertmacro MUI_LANGUAGE "Hindi"
!insertmacro MUI_LANGUAGE "Indonesian"
!insertmacro MUI_LANGUAGE "Italian"
!insertmacro MUI_LANGUAGE "Japanese"
!insertmacro MUI_LANGUAGE "Korean"
!insertmacro MUI_LANGUAGE "Dutch"
!insertmacro MUI_LANGUAGE "Polish"
!insertmacro MUI_LANGUAGE "PortugueseBR"
!insertmacro MUI_LANGUAGE "Russian"
!insertmacro MUI_LANGUAGE "Swedish"
!insertmacro MUI_LANGUAGE "Thai"
!insertmacro MUI_LANGUAGE "Turkish"
!insertmacro MUI_LANGUAGE "Ukrainian"
!insertmacro MUI_LANGUAGE "Vietnamese"
!insertmacro MUI_LANGUAGE "SimpChinese"
!include /CHARSET=UTF8 "installer-languages.nsh"
!insertmacro MUI_RESERVEFILE_LANGDLL

Function .onInit
  !insertmacro MUI_LANGDLL_DISPLAY
  System::Call 'kernel32::CreateMutexW(p 0, i 0, w "${GLOVE_SETUP_MUTEX}") p .r1 ?e'
  Pop $2
  ${If} $1 == 0
  ${OrIf} $2 == 183
    MessageBox MB_ICONSTOP "$(GloveSetupBusy)" /SD IDOK
    Abort
  ${EndIf}
  ${IfNot} ${RunningX64}
    MessageBox MB_ICONSTOP "$(GloveRequires64)" /SD IDOK
    Abort
  ${EndIf}
  FindWindow $0 "" "Glove"
  ${If} $0 != 0
    MessageBox MB_ICONSTOP "$(GloveCloseForSetup)" /SD IDOK
    Abort
  ${EndIf}
FunctionEnd

Section "Glove"
  SetShellVarContext current
  SetOutPath "$INSTDIR"
  File /r /x "debug.log" "${GLOVE_PACKAGE}\*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\Glove.lnk" "$INSTDIR\Glove.exe"
  WriteRegStr HKCU "${GLOVE_UNINSTALL_KEY}" "DisplayName" "Glove"
  WriteRegStr HKCU "${GLOVE_UNINSTALL_KEY}" "DisplayVersion" "${GLOVE_VERSION}"
  WriteRegStr HKCU "${GLOVE_UNINSTALL_KEY}" "Publisher" "Glove contributors"
  WriteRegStr HKCU "${GLOVE_UNINSTALL_KEY}" "DisplayIcon" "$INSTDIR\Glove.exe"
  WriteRegStr HKCU "${GLOVE_UNINSTALL_KEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${GLOVE_UNINSTALL_KEY}" "UninstallString" '$\"$INSTDIR\Uninstall.exe$\"'
  WriteRegDWORD HKCU "${GLOVE_UNINSTALL_KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${GLOVE_UNINSTALL_KEY}" "NoRepair" 1
SectionEnd

Function un.onInit
  !insertmacro MUI_UNGETLANGUAGE
  System::Call 'kernel32::CreateMutexW(p 0, i 0, w "${GLOVE_SETUP_MUTEX}") p .r1 ?e'
  Pop $2
  ${If} $1 == 0
  ${OrIf} $2 == 183
    MessageBox MB_ICONSTOP "$(GloveSetupBusy)" /SD IDOK
    Abort
  ${EndIf}
  FindWindow $0 "" "Glove"
  ${If} $0 != 0
    MessageBox MB_ICONSTOP "$(GloveCloseForRemoval)" /SD IDOK
    Abort
  ${EndIf}
FunctionEnd

Section "Uninstall"
  SetShellVarContext current
  Delete "$SMPROGRAMS\Glove.lnk"
  DeleteRegKey HKCU "${GLOVE_UNINSTALL_KEY}"
  !include "${GLOVE_UNINSTALL_FILES}"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
SectionEnd
