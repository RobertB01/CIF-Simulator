const xml_swarm_formation = `<?xml version="1.0" encoding="UTF-8"?>
<cif:Specification xmi:version="2.0" xmlns:xmi="http://www.omg.org/XMI" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:automata="http://eclipse.org/escet/cif/automata" xmlns:cif="http://eclipse.org/escet/cif" xmlns:declarations="http://eclipse.org/escet/cif/declarations" xmlns:expressions="http://eclipse.org/escet/cif/expressions" xmlns:position="http://eclipse.org/escet/position" xmlns:types="http://eclipse.org/escet/cif/types" xsi:schemaLocation="http://eclipse.org/escet/cif/automata http://eclipse.org/escet/cif#//automata http://eclipse.org/escet/cif/declarations http://eclipse.org/escet/cif#//declarations http://eclipse.org/escet/cif/expressions http://eclipse.org/escet/cif#//expressions http://eclipse.org/escet/cif/types http://eclipse.org/escet/cif#//types" xmi:id="1" name="specification">
  <position xmi:type="position:Position" xmi:id="2" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="1" startColumn="1" endLine="1" endColumn="1" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  <declarations xmi:type="declarations:Event" xmi:id="3" name="moveFW" controllable="true">
    <position xmi:type="position:Position" xmi:id="4" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="23" endOffset="1103" startColumn="14" endLine="23" endColumn="19" startOffset="1098" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="5" name="turnCW" controllable="true">
    <position xmi:type="position:Position" xmi:id="6" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="23" endOffset="1111" startColumn="22" endLine="23" endColumn="27" startOffset="1106" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="7" name="turnCCW" controllable="true">
    <position xmi:type="position:Position" xmi:id="8" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="23" endOffset="1120" startColumn="30" endLine="23" endColumn="36" startOffset="1114" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="9" name="moveStop" controllable="true">
    <position xmi:type="position:Position" xmi:id="10" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="23" endOffset="1130" startColumn="39" endLine="23" endColumn="46" startOffset="1123" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="11" name="moveEnded" controllable="false">
    <position xmi:type="position:Position" xmi:id="12" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="24" endOffset="1156" startColumn="16" endLine="24" endColumn="24" startOffset="1148" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="13" name="startTimer" controllable="true">
    <position xmi:type="position:Position" xmi:id="14" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="36" endOffset="1359" startColumn="14" endLine="36" endColumn="23" startOffset="1350" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="15" name="timeout" controllable="false">
    <position xmi:type="position:Position" xmi:id="16" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="37" endOffset="1383" startColumn="16" endLine="37" endColumn="22" startOffset="1377" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="17" name="sendBG" controllable="true">
    <position xmi:type="position:Position" xmi:id="18" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="48" endOffset="1537" startColumn="14" endLine="48" endColumn="19" startOffset="1532" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="19" name="sendBB" controllable="true">
    <position xmi:type="position:Position" xmi:id="20" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="48" endOffset="1545" startColumn="22" endLine="48" endColumn="27" startOffset="1540" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="21" name="sendOG" controllable="true">
    <position xmi:type="position:Position" xmi:id="22" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="48" endOffset="1553" startColumn="30" endLine="48" endColumn="35" startOffset="1548" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="23" name="sendOB" controllable="true">
    <position xmi:type="position:Position" xmi:id="24" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="48" endOffset="1561" startColumn="38" endLine="48" endColumn="43" startOffset="1556" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="25" name="sendAG" controllable="true">
    <position xmi:type="position:Position" xmi:id="26" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="48" endOffset="1569" startColumn="46" endLine="48" endColumn="51" startOffset="1564" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="27" name="sendAB" controllable="true">
    <position xmi:type="position:Position" xmi:id="28" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="48" endOffset="1577" startColumn="54" endLine="48" endColumn="59" startOffset="1572" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="29" name="sendE" controllable="true">
    <position xmi:type="position:Position" xmi:id="30" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="48" endOffset="1584" startColumn="62" endLine="48" endColumn="66" startOffset="1580" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="31" name="msgStop" controllable="true">
    <position xmi:type="position:Position" xmi:id="32" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="48" endOffset="1593" startColumn="69" endLine="48" endColumn="75" startOffset="1587" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="33" name="getMessage" controllable="true">
    <position xmi:type="position:Position" xmi:id="34" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="59" endOffset="1803" startColumn="14" endLine="59" endColumn="23" startOffset="1794" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="35" name="receiveBG" controllable="false">
    <position xmi:type="position:Position" xmi:id="36" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="60" endOffset="1829" startColumn="16" endLine="60" endColumn="24" startOffset="1821" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="37" name="receiveBB" controllable="false">
    <position xmi:type="position:Position" xmi:id="38" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="60" endOffset="1840" startColumn="27" endLine="60" endColumn="35" startOffset="1832" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="39" name="receiveOG" controllable="false">
    <position xmi:type="position:Position" xmi:id="40" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="60" endOffset="1851" startColumn="38" endLine="60" endColumn="46" startOffset="1843" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="41" name="receiveOB" controllable="false">
    <position xmi:type="position:Position" xmi:id="42" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="60" endOffset="1862" startColumn="49" endLine="60" endColumn="57" startOffset="1854" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="43" name="receiveAG" controllable="false">
    <position xmi:type="position:Position" xmi:id="44" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="60" endOffset="1873" startColumn="60" endLine="60" endColumn="68" startOffset="1865" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="45" name="receiveAB" controllable="false">
    <position xmi:type="position:Position" xmi:id="46" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="60" endOffset="1884" startColumn="71" endLine="60" endColumn="79" startOffset="1876" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="47" name="join" controllable="true">
    <position xmi:type="position:Position" xmi:id="48" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="71" endOffset="2104" startColumn="14" endLine="71" endColumn="17" startOffset="2101" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="49" name="setGreen" controllable="false">
    <position xmi:type="position:Position" xmi:id="50" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="72" endOffset="2129" startColumn="16" endLine="72" endColumn="23" startOffset="2122" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="51" name="setLeader" controllable="false">
    <position xmi:type="position:Position" xmi:id="52" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="72" endOffset="2140" startColumn="26" endLine="72" endColumn="34" startOffset="2132" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="53" name="setBlue" controllable="false">
    <position xmi:type="position:Position" xmi:id="54" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="72" endOffset="2149" startColumn="37" endLine="72" endColumn="43" startOffset="2143" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="55" name="ignoreOG" controllable="true">
    <position xmi:type="position:Position" xmi:id="56" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="96" endOffset="2481" startColumn="14" endLine="96" endColumn="21" startOffset="2474" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <declarations xmi:type="declarations:Event" xmi:id="57" name="ignoreOB" controllable="true">
    <position xmi:type="position:Position" xmi:id="58" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="96" endOffset="2491" startColumn="24" endLine="96" endColumn="31" startOffset="2484" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
  </declarations>
  <components xmi:type="automata:Automaton" xmi:id="59" name="Movement" kind="Plant">
    <position xmi:type="position:Position" xmi:id="60" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="26" endOffset="1173" startColumn="7" endLine="26" endColumn="14" startOffset="1166" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="61" name="q1">
      <position xmi:type="position:Position" xmi:id="62" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="27" endOffset="1195" startColumn="12" endLine="27" endColumn="13" startOffset="1194" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="63" value="true">
        <position xmi:type="position:Position" xmi:id="64" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="28" endOffset="1208" startColumn="5" endLine="28" endColumn="11" startOffset="1202" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="65">
          <position xmi:type="position:Position" xmi:id="66" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="28" endOffset="1208" startColumn="5" endLine="28" endColumn="11" startOffset="1202" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="67" target="91">
        <position xmi:type="position:Position" xmi:id="68" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1226" startColumn="5" endLine="29" endColumn="8" startOffset="1223" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="69">
          <position xmi:type="position:Position" xmi:id="70" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1233" startColumn="10" endLine="29" endColumn="15" startOffset="1228" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="71" event="3">
            <position xmi:type="position:Position" xmi:id="72" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1233" startColumn="10" endLine="29" endColumn="15" startOffset="1228" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="73">
              <position xmi:type="position:Position" xmi:id="74" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1233" startColumn="10" endLine="29" endColumn="15" startOffset="1228" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="75">
          <position xmi:type="position:Position" xmi:id="76" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1241" startColumn="18" endLine="29" endColumn="23" startOffset="1236" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="77" event="5">
            <position xmi:type="position:Position" xmi:id="78" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1241" startColumn="18" endLine="29" endColumn="23" startOffset="1236" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="79">
              <position xmi:type="position:Position" xmi:id="80" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1241" startColumn="18" endLine="29" endColumn="23" startOffset="1236" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="81">
          <position xmi:type="position:Position" xmi:id="82" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1250" startColumn="26" endLine="29" endColumn="32" startOffset="1244" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="83" event="7">
            <position xmi:type="position:Position" xmi:id="84" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1250" startColumn="26" endLine="29" endColumn="32" startOffset="1244" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="85">
              <position xmi:type="position:Position" xmi:id="86" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="29" endOffset="1250" startColumn="26" endLine="29" endColumn="32" startOffset="1244" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="87" value="true">
        <position xmi:type="position:Position" xmi:id="88" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="28" endOffset="1216" startColumn="14" endLine="28" endColumn="19" startOffset="1211" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="89">
          <position xmi:type="position:Position" xmi:id="90" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="28" endOffset="1216" startColumn="14" endLine="28" endColumn="19" startOffset="1211" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="91" name="q2">
      <position xmi:type="position:Position" xmi:id="92" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="31" endOffset="1274" startColumn="12" endLine="31" endColumn="13" startOffset="1273" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="93" target="61">
        <position xmi:type="position:Position" xmi:id="94" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="32" endOffset="1284" startColumn="5" endLine="32" endColumn="8" startOffset="1281" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="95">
          <position xmi:type="position:Position" xmi:id="96" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="32" endOffset="1294" startColumn="10" endLine="32" endColumn="18" startOffset="1286" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="97" event="11">
            <position xmi:type="position:Position" xmi:id="98" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="32" endOffset="1294" startColumn="10" endLine="32" endColumn="18" startOffset="1286" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="99">
              <position xmi:type="position:Position" xmi:id="100" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="32" endOffset="1294" startColumn="10" endLine="32" endColumn="18" startOffset="1286" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="101" target="61">
        <position xmi:type="position:Position" xmi:id="102" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="33" endOffset="1312" startColumn="5" endLine="33" endColumn="8" startOffset="1309" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="103">
          <position xmi:type="position:Position" xmi:id="104" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="33" endOffset="1321" startColumn="10" endLine="33" endColumn="17" startOffset="1314" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="105" event="9">
            <position xmi:type="position:Position" xmi:id="106" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="33" endOffset="1321" startColumn="10" endLine="33" endColumn="17" startOffset="1314" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="107">
              <position xmi:type="position:Position" xmi:id="108" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="33" endOffset="1321" startColumn="10" endLine="33" endColumn="17" startOffset="1314" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="109" name="Timer" kind="Plant">
    <position xmi:type="position:Position" xmi:id="110" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="39" endOffset="1397" startColumn="7" endLine="39" endColumn="11" startOffset="1393" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="111" name="q1">
      <position xmi:type="position:Position" xmi:id="112" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="40" endOffset="1419" startColumn="12" endLine="40" endColumn="13" startOffset="1418" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="113" value="true">
        <position xmi:type="position:Position" xmi:id="114" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="41" endOffset="1432" startColumn="5" endLine="41" endColumn="11" startOffset="1426" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="115">
          <position xmi:type="position:Position" xmi:id="116" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="41" endOffset="1432" startColumn="5" endLine="41" endColumn="11" startOffset="1426" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="117" target="129">
        <position xmi:type="position:Position" xmi:id="118" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="42" endOffset="1450" startColumn="5" endLine="42" endColumn="8" startOffset="1447" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="119">
          <position xmi:type="position:Position" xmi:id="120" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="42" endOffset="1461" startColumn="10" endLine="42" endColumn="19" startOffset="1452" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="121" event="13">
            <position xmi:type="position:Position" xmi:id="122" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="42" endOffset="1461" startColumn="10" endLine="42" endColumn="19" startOffset="1452" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="123">
              <position xmi:type="position:Position" xmi:id="124" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="42" endOffset="1461" startColumn="10" endLine="42" endColumn="19" startOffset="1452" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="125" value="true">
        <position xmi:type="position:Position" xmi:id="126" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="41" endOffset="1440" startColumn="14" endLine="41" endColumn="19" startOffset="1435" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="127">
          <position xmi:type="position:Position" xmi:id="128" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="41" endOffset="1440" startColumn="14" endLine="41" endColumn="19" startOffset="1435" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="129" name="q2">
      <position xmi:type="position:Position" xmi:id="130" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="44" endOffset="1485" startColumn="12" endLine="44" endColumn="13" startOffset="1484" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="131" target="111">
        <position xmi:type="position:Position" xmi:id="132" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="45" endOffset="1495" startColumn="5" endLine="45" endColumn="8" startOffset="1492" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="133">
          <position xmi:type="position:Position" xmi:id="134" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="45" endOffset="1503" startColumn="10" endLine="45" endColumn="16" startOffset="1497" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="135" event="15">
            <position xmi:type="position:Position" xmi:id="136" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="45" endOffset="1503" startColumn="10" endLine="45" endColumn="16" startOffset="1497" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="137">
              <position xmi:type="position:Position" xmi:id="138" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="45" endOffset="1503" startColumn="10" endLine="45" endColumn="16" startOffset="1497" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="139" name="MessageSending" kind="Plant">
    <position xmi:type="position:Position" xmi:id="140" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="50" endOffset="1616" startColumn="7" endLine="50" endColumn="20" startOffset="1603" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="141" name="q1">
      <position xmi:type="position:Position" xmi:id="142" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="51" endOffset="1638" startColumn="12" endLine="51" endColumn="13" startOffset="1637" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="143" value="true">
        <position xmi:type="position:Position" xmi:id="144" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="52" endOffset="1651" startColumn="5" endLine="52" endColumn="11" startOffset="1645" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="145">
          <position xmi:type="position:Position" xmi:id="146" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="52" endOffset="1651" startColumn="5" endLine="52" endColumn="11" startOffset="1645" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="147" target="195">
        <position xmi:type="position:Position" xmi:id="148" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1669" startColumn="5" endLine="53" endColumn="8" startOffset="1666" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="149">
          <position xmi:type="position:Position" xmi:id="150" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1676" startColumn="10" endLine="53" endColumn="15" startOffset="1671" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="151" event="17">
            <position xmi:type="position:Position" xmi:id="152" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1676" startColumn="10" endLine="53" endColumn="15" startOffset="1671" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="153">
              <position xmi:type="position:Position" xmi:id="154" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1676" startColumn="10" endLine="53" endColumn="15" startOffset="1671" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="155">
          <position xmi:type="position:Position" xmi:id="156" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1684" startColumn="18" endLine="53" endColumn="23" startOffset="1679" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="157" event="19">
            <position xmi:type="position:Position" xmi:id="158" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1684" startColumn="18" endLine="53" endColumn="23" startOffset="1679" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="159">
              <position xmi:type="position:Position" xmi:id="160" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1684" startColumn="18" endLine="53" endColumn="23" startOffset="1679" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="161">
          <position xmi:type="position:Position" xmi:id="162" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1692" startColumn="26" endLine="53" endColumn="31" startOffset="1687" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="163" event="21">
            <position xmi:type="position:Position" xmi:id="164" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1692" startColumn="26" endLine="53" endColumn="31" startOffset="1687" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="165">
              <position xmi:type="position:Position" xmi:id="166" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1692" startColumn="26" endLine="53" endColumn="31" startOffset="1687" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="167">
          <position xmi:type="position:Position" xmi:id="168" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1700" startColumn="34" endLine="53" endColumn="39" startOffset="1695" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="169" event="23">
            <position xmi:type="position:Position" xmi:id="170" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1700" startColumn="34" endLine="53" endColumn="39" startOffset="1695" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="171">
              <position xmi:type="position:Position" xmi:id="172" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1700" startColumn="34" endLine="53" endColumn="39" startOffset="1695" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="173">
          <position xmi:type="position:Position" xmi:id="174" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1708" startColumn="42" endLine="53" endColumn="47" startOffset="1703" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="175" event="25">
            <position xmi:type="position:Position" xmi:id="176" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1708" startColumn="42" endLine="53" endColumn="47" startOffset="1703" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="177">
              <position xmi:type="position:Position" xmi:id="178" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1708" startColumn="42" endLine="53" endColumn="47" startOffset="1703" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="179">
          <position xmi:type="position:Position" xmi:id="180" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1716" startColumn="50" endLine="53" endColumn="55" startOffset="1711" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="181" event="27">
            <position xmi:type="position:Position" xmi:id="182" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1716" startColumn="50" endLine="53" endColumn="55" startOffset="1711" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="183">
              <position xmi:type="position:Position" xmi:id="184" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1716" startColumn="50" endLine="53" endColumn="55" startOffset="1711" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="185">
          <position xmi:type="position:Position" xmi:id="186" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1723" startColumn="58" endLine="53" endColumn="62" startOffset="1719" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="187" event="29">
            <position xmi:type="position:Position" xmi:id="188" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1723" startColumn="58" endLine="53" endColumn="62" startOffset="1719" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="189">
              <position xmi:type="position:Position" xmi:id="190" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="53" endOffset="1723" startColumn="58" endLine="53" endColumn="62" startOffset="1719" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="191" value="true">
        <position xmi:type="position:Position" xmi:id="192" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="52" endOffset="1659" startColumn="14" endLine="52" endColumn="19" startOffset="1654" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="193">
          <position xmi:type="position:Position" xmi:id="194" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="52" endOffset="1659" startColumn="14" endLine="52" endColumn="19" startOffset="1654" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="195" name="q2">
      <position xmi:type="position:Position" xmi:id="196" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="55" endOffset="1747" startColumn="12" endLine="55" endColumn="13" startOffset="1746" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="197" target="141">
        <position xmi:type="position:Position" xmi:id="198" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="56" endOffset="1757" startColumn="5" endLine="56" endColumn="8" startOffset="1754" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="199">
          <position xmi:type="position:Position" xmi:id="200" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="56" endOffset="1765" startColumn="10" endLine="56" endColumn="16" startOffset="1759" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="201" event="31">
            <position xmi:type="position:Position" xmi:id="202" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="56" endOffset="1765" startColumn="10" endLine="56" endColumn="16" startOffset="1759" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="203">
              <position xmi:type="position:Position" xmi:id="204" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="56" endOffset="1765" startColumn="10" endLine="56" endColumn="16" startOffset="1759" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="205" name="MessageReceiving" kind="Plant">
    <position xmi:type="position:Position" xmi:id="206" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="62" endOffset="1909" startColumn="7" endLine="62" endColumn="22" startOffset="1894" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="207" name="q1">
      <position xmi:type="position:Position" xmi:id="208" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="63" endOffset="1931" startColumn="12" endLine="63" endColumn="13" startOffset="1930" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="209" value="true">
        <position xmi:type="position:Position" xmi:id="210" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="64" endOffset="1944" startColumn="5" endLine="64" endColumn="11" startOffset="1938" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="211">
          <position xmi:type="position:Position" xmi:id="212" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="64" endOffset="1944" startColumn="5" endLine="64" endColumn="11" startOffset="1938" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="213" target="225">
        <position xmi:type="position:Position" xmi:id="214" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="65" endOffset="1962" startColumn="5" endLine="65" endColumn="8" startOffset="1959" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="215">
          <position xmi:type="position:Position" xmi:id="216" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="65" endOffset="1973" startColumn="10" endLine="65" endColumn="19" startOffset="1964" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="217" event="33">
            <position xmi:type="position:Position" xmi:id="218" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="65" endOffset="1973" startColumn="10" endLine="65" endColumn="19" startOffset="1964" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="219">
              <position xmi:type="position:Position" xmi:id="220" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="65" endOffset="1973" startColumn="10" endLine="65" endColumn="19" startOffset="1964" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="221" value="true">
        <position xmi:type="position:Position" xmi:id="222" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="64" endOffset="1952" startColumn="14" endLine="64" endColumn="19" startOffset="1947" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="223">
          <position xmi:type="position:Position" xmi:id="224" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="64" endOffset="1952" startColumn="14" endLine="64" endColumn="19" startOffset="1947" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="225" name="q2">
      <position xmi:type="position:Position" xmi:id="226" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="67" endOffset="1997" startColumn="12" endLine="67" endColumn="13" startOffset="1996" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="227" target="207">
        <position xmi:type="position:Position" xmi:id="228" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2007" startColumn="5" endLine="68" endColumn="8" startOffset="2004" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="229">
          <position xmi:type="position:Position" xmi:id="230" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2017" startColumn="10" endLine="68" endColumn="18" startOffset="2009" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="231" event="35">
            <position xmi:type="position:Position" xmi:id="232" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2017" startColumn="10" endLine="68" endColumn="18" startOffset="2009" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="233">
              <position xmi:type="position:Position" xmi:id="234" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2017" startColumn="10" endLine="68" endColumn="18" startOffset="2009" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="235">
          <position xmi:type="position:Position" xmi:id="236" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2028" startColumn="21" endLine="68" endColumn="29" startOffset="2020" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="237" event="37">
            <position xmi:type="position:Position" xmi:id="238" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2028" startColumn="21" endLine="68" endColumn="29" startOffset="2020" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="239">
              <position xmi:type="position:Position" xmi:id="240" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2028" startColumn="21" endLine="68" endColumn="29" startOffset="2020" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="241">
          <position xmi:type="position:Position" xmi:id="242" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2039" startColumn="32" endLine="68" endColumn="40" startOffset="2031" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="243" event="39">
            <position xmi:type="position:Position" xmi:id="244" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2039" startColumn="32" endLine="68" endColumn="40" startOffset="2031" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="245">
              <position xmi:type="position:Position" xmi:id="246" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2039" startColumn="32" endLine="68" endColumn="40" startOffset="2031" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="247">
          <position xmi:type="position:Position" xmi:id="248" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2050" startColumn="43" endLine="68" endColumn="51" startOffset="2042" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="249" event="41">
            <position xmi:type="position:Position" xmi:id="250" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2050" startColumn="43" endLine="68" endColumn="51" startOffset="2042" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="251">
              <position xmi:type="position:Position" xmi:id="252" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2050" startColumn="43" endLine="68" endColumn="51" startOffset="2042" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="253">
          <position xmi:type="position:Position" xmi:id="254" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2061" startColumn="54" endLine="68" endColumn="62" startOffset="2053" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="255" event="43">
            <position xmi:type="position:Position" xmi:id="256" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2061" startColumn="54" endLine="68" endColumn="62" startOffset="2053" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="257">
              <position xmi:type="position:Position" xmi:id="258" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2061" startColumn="54" endLine="68" endColumn="62" startOffset="2053" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="259">
          <position xmi:type="position:Position" xmi:id="260" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2072" startColumn="65" endLine="68" endColumn="73" startOffset="2064" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="261" event="45">
            <position xmi:type="position:Position" xmi:id="262" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2072" startColumn="65" endLine="68" endColumn="73" startOffset="2064" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="263">
              <position xmi:type="position:Position" xmi:id="264" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="68" endOffset="2072" startColumn="65" endLine="68" endColumn="73" startOffset="2064" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="265" name="Configuration" kind="Plant">
    <position xmi:type="position:Position" xmi:id="266" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="74" endOffset="2171" startColumn="7" endLine="74" endColumn="19" startOffset="2159" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="267" name="q1">
      <position xmi:type="position:Position" xmi:id="268" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="75" endOffset="2193" startColumn="12" endLine="75" endColumn="13" startOffset="2192" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="269" value="true">
        <position xmi:type="position:Position" xmi:id="270" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="76" endOffset="2206" startColumn="5" endLine="76" endColumn="11" startOffset="2200" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="271">
          <position xmi:type="position:Position" xmi:id="272" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="76" endOffset="2206" startColumn="5" endLine="76" endColumn="11" startOffset="2200" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="273" target="301">
        <position xmi:type="position:Position" xmi:id="274" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="77" endOffset="2224" startColumn="5" endLine="77" endColumn="8" startOffset="2221" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="275">
          <position xmi:type="position:Position" xmi:id="276" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="77" endOffset="2233" startColumn="10" endLine="77" endColumn="17" startOffset="2226" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="277" event="49">
            <position xmi:type="position:Position" xmi:id="278" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="77" endOffset="2233" startColumn="10" endLine="77" endColumn="17" startOffset="2226" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="279">
              <position xmi:type="position:Position" xmi:id="280" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="77" endOffset="2233" startColumn="10" endLine="77" endColumn="17" startOffset="2226" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="281" target="315">
        <position xmi:type="position:Position" xmi:id="282" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="78" endOffset="2251" startColumn="5" endLine="78" endColumn="8" startOffset="2248" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="283">
          <position xmi:type="position:Position" xmi:id="284" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="78" endOffset="2261" startColumn="10" endLine="78" endColumn="18" startOffset="2253" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="285" event="51">
            <position xmi:type="position:Position" xmi:id="286" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="78" endOffset="2261" startColumn="10" endLine="78" endColumn="18" startOffset="2253" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="287">
              <position xmi:type="position:Position" xmi:id="288" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="78" endOffset="2261" startColumn="10" endLine="78" endColumn="18" startOffset="2253" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="289" target="321">
        <position xmi:type="position:Position" xmi:id="290" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="79" endOffset="2279" startColumn="5" endLine="79" endColumn="8" startOffset="2276" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="291">
          <position xmi:type="position:Position" xmi:id="292" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="79" endOffset="2287" startColumn="10" endLine="79" endColumn="16" startOffset="2281" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="293" event="53">
            <position xmi:type="position:Position" xmi:id="294" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="79" endOffset="2287" startColumn="10" endLine="79" endColumn="16" startOffset="2281" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="295">
              <position xmi:type="position:Position" xmi:id="296" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="79" endOffset="2287" startColumn="10" endLine="79" endColumn="16" startOffset="2281" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="297" value="true">
        <position xmi:type="position:Position" xmi:id="298" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="76" endOffset="2214" startColumn="14" endLine="76" endColumn="19" startOffset="2209" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="299">
          <position xmi:type="position:Position" xmi:id="300" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="76" endOffset="2214" startColumn="14" endLine="76" endColumn="19" startOffset="2209" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="301" name="q2">
      <position xmi:type="position:Position" xmi:id="302" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="81" endOffset="2311" startColumn="12" endLine="81" endColumn="13" startOffset="2310" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="303" target="335">
        <position xmi:type="position:Position" xmi:id="304" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="83" endOffset="2333" startColumn="5" endLine="83" endColumn="8" startOffset="2330" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="305">
          <position xmi:type="position:Position" xmi:id="306" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="83" endOffset="2338" startColumn="10" endLine="83" endColumn="13" startOffset="2335" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="307" event="47">
            <position xmi:type="position:Position" xmi:id="308" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="83" endOffset="2338" startColumn="10" endLine="83" endColumn="13" startOffset="2335" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="309">
              <position xmi:type="position:Position" xmi:id="310" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="83" endOffset="2338" startColumn="10" endLine="83" endColumn="13" startOffset="2335" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="311" value="true">
        <position xmi:type="position:Position" xmi:id="312" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="82" endOffset="2323" startColumn="5" endLine="82" endColumn="10" startOffset="2318" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="313">
          <position xmi:type="position:Position" xmi:id="314" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="82" endOffset="2323" startColumn="5" endLine="82" endColumn="10" startOffset="2318" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="315" name="q3">
      <position xmi:type="position:Position" xmi:id="316" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="85" endOffset="2362" startColumn="12" endLine="85" endColumn="13" startOffset="2361" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="317" value="true">
        <position xmi:type="position:Position" xmi:id="318" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="86" endOffset="2374" startColumn="5" endLine="86" endColumn="10" startOffset="2369" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="319">
          <position xmi:type="position:Position" xmi:id="320" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="86" endOffset="2374" startColumn="5" endLine="86" endColumn="10" startOffset="2369" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="321" name="q4">
      <position xmi:type="position:Position" xmi:id="322" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="88" endOffset="2390" startColumn="12" endLine="88" endColumn="13" startOffset="2389" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="323" target="335">
        <position xmi:type="position:Position" xmi:id="324" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="90" endOffset="2412" startColumn="5" endLine="90" endColumn="8" startOffset="2409" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="325">
          <position xmi:type="position:Position" xmi:id="326" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="90" endOffset="2417" startColumn="10" endLine="90" endColumn="13" startOffset="2414" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="327" event="47">
            <position xmi:type="position:Position" xmi:id="328" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="90" endOffset="2417" startColumn="10" endLine="90" endColumn="13" startOffset="2414" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="329">
              <position xmi:type="position:Position" xmi:id="330" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="90" endOffset="2417" startColumn="10" endLine="90" endColumn="13" startOffset="2414" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="331" value="true">
        <position xmi:type="position:Position" xmi:id="332" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="89" endOffset="2402" startColumn="5" endLine="89" endColumn="10" startOffset="2397" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="333">
          <position xmi:type="position:Position" xmi:id="334" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="89" endOffset="2402" startColumn="5" endLine="89" endColumn="10" startOffset="2397" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="335" name="q5">
      <position xmi:type="position:Position" xmi:id="336" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="92" endOffset="2441" startColumn="12" endLine="92" endColumn="13" startOffset="2440" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="337" value="true">
        <position xmi:type="position:Position" xmi:id="338" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="93" endOffset="2453" startColumn="5" endLine="93" endColumn="10" startOffset="2448" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="339">
          <position xmi:type="position:Position" xmi:id="340" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="93" endOffset="2453" startColumn="5" endLine="93" endColumn="10" startOffset="2448" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="341" name="IgnoreOffer" kind="Plant">
    <position xmi:type="position:Position" xmi:id="342" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="98" endOffset="2511" startColumn="7" endLine="98" endColumn="17" startOffset="2501" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="343" name="q1">
      <position xmi:type="position:Position" xmi:id="344" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="99" endOffset="2533" startColumn="12" endLine="99" endColumn="13" startOffset="2532" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="345" value="true">
        <position xmi:type="position:Position" xmi:id="346" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="100" endOffset="2546" startColumn="5" endLine="100" endColumn="11" startOffset="2540" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="347">
          <position xmi:type="position:Position" xmi:id="348" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="100" endOffset="2546" startColumn="5" endLine="100" endColumn="11" startOffset="2540" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="349">
        <position xmi:type="position:Position" xmi:id="350" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="101" endOffset="2564" startColumn="5" endLine="101" endColumn="8" startOffset="2561" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="351">
          <position xmi:type="position:Position" xmi:id="352" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="101" endOffset="2573" startColumn="10" endLine="101" endColumn="17" startOffset="2566" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="353" event="55">
            <position xmi:type="position:Position" xmi:id="354" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="101" endOffset="2573" startColumn="10" endLine="101" endColumn="17" startOffset="2566" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="355">
              <position xmi:type="position:Position" xmi:id="356" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="101" endOffset="2573" startColumn="10" endLine="101" endColumn="17" startOffset="2566" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="357">
          <position xmi:type="position:Position" xmi:id="358" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="101" endOffset="2583" startColumn="20" endLine="101" endColumn="27" startOffset="2576" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="359" event="57">
            <position xmi:type="position:Position" xmi:id="360" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="101" endOffset="2583" startColumn="20" endLine="101" endColumn="27" startOffset="2576" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="361">
              <position xmi:type="position:Position" xmi:id="362" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="101" endOffset="2583" startColumn="20" endLine="101" endColumn="27" startOffset="2576" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="363" value="true">
        <position xmi:type="position:Position" xmi:id="364" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="100" endOffset="2554" startColumn="14" endLine="100" endColumn="19" startOffset="2549" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="365">
          <position xmi:type="position:Position" xmi:id="366" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="100" endOffset="2554" startColumn="14" endLine="100" endColumn="19" startOffset="2549" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="367" name="NonFollowersMove" kind="Requirement">
    <position xmi:type="position:Position" xmi:id="368" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="106" endOffset="2636" startColumn="13" endLine="106" endColumn="28" startOffset="2621" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="369" name="q1">
      <position xmi:type="position:Position" xmi:id="370" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="107" endOffset="2658" startColumn="12" endLine="107" endColumn="13" startOffset="2657" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="371" value="true">
        <position xmi:type="position:Position" xmi:id="372" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="108" endOffset="2671" startColumn="5" endLine="108" endColumn="11" startOffset="2665" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="373">
          <position xmi:type="position:Position" xmi:id="374" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="108" endOffset="2671" startColumn="5" endLine="108" endColumn="11" startOffset="2665" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="375" target="401">
        <position xmi:type="position:Position" xmi:id="376" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="109" endOffset="2689" startColumn="5" endLine="109" endColumn="8" startOffset="2686" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="377">
          <position xmi:type="position:Position" xmi:id="378" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="109" endOffset="2698" startColumn="10" endLine="109" endColumn="17" startOffset="2691" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="379" event="49">
            <position xmi:type="position:Position" xmi:id="380" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="109" endOffset="2698" startColumn="10" endLine="109" endColumn="17" startOffset="2691" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="381">
              <position xmi:type="position:Position" xmi:id="382" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="109" endOffset="2698" startColumn="10" endLine="109" endColumn="17" startOffset="2691" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="383">
          <position xmi:type="position:Position" xmi:id="384" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="109" endOffset="2707" startColumn="20" endLine="109" endColumn="26" startOffset="2701" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="385" event="53">
            <position xmi:type="position:Position" xmi:id="386" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="109" endOffset="2707" startColumn="20" endLine="109" endColumn="26" startOffset="2701" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="387">
              <position xmi:type="position:Position" xmi:id="388" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="109" endOffset="2707" startColumn="20" endLine="109" endColumn="26" startOffset="2701" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="389" target="435">
        <position xmi:type="position:Position" xmi:id="390" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="110" endOffset="2725" startColumn="5" endLine="110" endColumn="8" startOffset="2722" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="391">
          <position xmi:type="position:Position" xmi:id="392" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="110" endOffset="2735" startColumn="10" endLine="110" endColumn="18" startOffset="2727" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="393" event="51">
            <position xmi:type="position:Position" xmi:id="394" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="110" endOffset="2735" startColumn="10" endLine="110" endColumn="18" startOffset="2727" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="395">
              <position xmi:type="position:Position" xmi:id="396" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="110" endOffset="2735" startColumn="10" endLine="110" endColumn="18" startOffset="2727" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="397" value="true">
        <position xmi:type="position:Position" xmi:id="398" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="108" endOffset="2679" startColumn="14" endLine="108" endColumn="19" startOffset="2674" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="399">
          <position xmi:type="position:Position" xmi:id="400" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="108" endOffset="2679" startColumn="14" endLine="108" endColumn="19" startOffset="2674" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="401" name="q2">
      <position xmi:type="position:Position" xmi:id="402" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="112" endOffset="2759" startColumn="12" endLine="112" endColumn="13" startOffset="2758" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="403" target="435">
        <position xmi:type="position:Position" xmi:id="404" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="114" endOffset="2781" startColumn="5" endLine="114" endColumn="8" startOffset="2778" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="405">
          <position xmi:type="position:Position" xmi:id="406" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="114" endOffset="2786" startColumn="10" endLine="114" endColumn="13" startOffset="2783" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="407" event="47">
            <position xmi:type="position:Position" xmi:id="408" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="114" endOffset="2786" startColumn="10" endLine="114" endColumn="13" startOffset="2783" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="409">
              <position xmi:type="position:Position" xmi:id="410" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="114" endOffset="2786" startColumn="10" endLine="114" endColumn="13" startOffset="2783" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="411">
        <position xmi:type="position:Position" xmi:id="412" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2804" startColumn="5" endLine="115" endColumn="8" startOffset="2801" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="413">
          <position xmi:type="position:Position" xmi:id="414" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2811" startColumn="10" endLine="115" endColumn="15" startOffset="2806" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="415" event="3">
            <position xmi:type="position:Position" xmi:id="416" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2811" startColumn="10" endLine="115" endColumn="15" startOffset="2806" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="417">
              <position xmi:type="position:Position" xmi:id="418" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2811" startColumn="10" endLine="115" endColumn="15" startOffset="2806" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="419">
          <position xmi:type="position:Position" xmi:id="420" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2819" startColumn="18" endLine="115" endColumn="23" startOffset="2814" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="421" event="5">
            <position xmi:type="position:Position" xmi:id="422" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2819" startColumn="18" endLine="115" endColumn="23" startOffset="2814" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="423">
              <position xmi:type="position:Position" xmi:id="424" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2819" startColumn="18" endLine="115" endColumn="23" startOffset="2814" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="425">
          <position xmi:type="position:Position" xmi:id="426" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2828" startColumn="26" endLine="115" endColumn="32" startOffset="2822" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="427" event="7">
            <position xmi:type="position:Position" xmi:id="428" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2828" startColumn="26" endLine="115" endColumn="32" startOffset="2822" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="429">
              <position xmi:type="position:Position" xmi:id="430" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="115" endOffset="2828" startColumn="26" endLine="115" endColumn="32" startOffset="2822" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="431" value="true">
        <position xmi:type="position:Position" xmi:id="432" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="113" endOffset="2771" startColumn="5" endLine="113" endColumn="10" startOffset="2766" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="433">
          <position xmi:type="position:Position" xmi:id="434" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="113" endOffset="2771" startColumn="5" endLine="113" endColumn="10" startOffset="2766" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="435" name="q3">
      <position xmi:type="position:Position" xmi:id="436" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="117" endOffset="2844" startColumn="12" endLine="117" endColumn="13" startOffset="2843" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="437">
        <position xmi:type="position:Position" xmi:id="438" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="119" endOffset="2866" startColumn="5" endLine="119" endColumn="8" startOffset="2863" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="439">
          <position xmi:type="position:Position" xmi:id="440" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="119" endOffset="2875" startColumn="10" endLine="119" endColumn="17" startOffset="2868" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="441" event="9">
            <position xmi:type="position:Position" xmi:id="442" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="119" endOffset="2875" startColumn="10" endLine="119" endColumn="17" startOffset="2868" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="443">
              <position xmi:type="position:Position" xmi:id="444" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="119" endOffset="2875" startColumn="10" endLine="119" endColumn="17" startOffset="2868" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="445" value="true">
        <position xmi:type="position:Position" xmi:id="446" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="118" endOffset="2856" startColumn="5" endLine="118" endColumn="10" startOffset="2851" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="447">
          <position xmi:type="position:Position" xmi:id="448" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="118" endOffset="2856" startColumn="5" endLine="118" endColumn="10" startOffset="2851" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="449" name="SendOffer" kind="Requirement">
    <position xmi:type="position:Position" xmi:id="450" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="122" endOffset="2903" startColumn="13" endLine="122" endColumn="21" startOffset="2895" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="451" name="q1">
      <position xmi:type="position:Position" xmi:id="452" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="123" endOffset="2925" startColumn="12" endLine="123" endColumn="13" startOffset="2924" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="453" value="true">
        <position xmi:type="position:Position" xmi:id="454" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="124" endOffset="2938" startColumn="5" endLine="124" endColumn="11" startOffset="2932" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="455">
          <position xmi:type="position:Position" xmi:id="456" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="124" endOffset="2938" startColumn="5" endLine="124" endColumn="11" startOffset="2932" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="457" target="483">
        <position xmi:type="position:Position" xmi:id="458" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="125" endOffset="2956" startColumn="5" endLine="125" endColumn="8" startOffset="2953" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="459">
          <position xmi:type="position:Position" xmi:id="460" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="125" endOffset="2966" startColumn="10" endLine="125" endColumn="18" startOffset="2958" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="461" event="51">
            <position xmi:type="position:Position" xmi:id="462" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="125" endOffset="2966" startColumn="10" endLine="125" endColumn="18" startOffset="2958" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="463">
              <position xmi:type="position:Position" xmi:id="464" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="125" endOffset="2966" startColumn="10" endLine="125" endColumn="18" startOffset="2958" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="465">
        <position xmi:type="position:Position" xmi:id="466" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="126" endOffset="2984" startColumn="5" endLine="126" endColumn="8" startOffset="2981" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="467">
          <position xmi:type="position:Position" xmi:id="468" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="126" endOffset="2994" startColumn="10" endLine="126" endColumn="18" startOffset="2986" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="469" event="37">
            <position xmi:type="position:Position" xmi:id="470" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="126" endOffset="2994" startColumn="10" endLine="126" endColumn="18" startOffset="2986" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="471">
              <position xmi:type="position:Position" xmi:id="472" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="126" endOffset="2994" startColumn="10" endLine="126" endColumn="18" startOffset="2986" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="473">
          <position xmi:type="position:Position" xmi:id="474" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="126" endOffset="3005" startColumn="21" endLine="126" endColumn="29" startOffset="2997" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="475" event="35">
            <position xmi:type="position:Position" xmi:id="476" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="126" endOffset="3005" startColumn="21" endLine="126" endColumn="29" startOffset="2997" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="477">
              <position xmi:type="position:Position" xmi:id="478" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="126" endOffset="3005" startColumn="21" endLine="126" endColumn="29" startOffset="2997" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="479" value="true">
        <position xmi:type="position:Position" xmi:id="480" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="124" endOffset="2946" startColumn="14" endLine="124" endColumn="19" startOffset="2941" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="481">
          <position xmi:type="position:Position" xmi:id="482" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="124" endOffset="2946" startColumn="14" endLine="124" endColumn="19" startOffset="2941" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="483" name="q2">
      <position xmi:type="position:Position" xmi:id="484" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="128" endOffset="3021" startColumn="12" endLine="128" endColumn="13" startOffset="3020" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="485" target="505">
        <position xmi:type="position:Position" xmi:id="486" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="130" endOffset="3043" startColumn="5" endLine="130" endColumn="8" startOffset="3040" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="487">
          <position xmi:type="position:Position" xmi:id="488" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="130" endOffset="3053" startColumn="10" endLine="130" endColumn="18" startOffset="3045" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="489" event="35">
            <position xmi:type="position:Position" xmi:id="490" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="130" endOffset="3053" startColumn="10" endLine="130" endColumn="18" startOffset="3045" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="491">
              <position xmi:type="position:Position" xmi:id="492" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="130" endOffset="3053" startColumn="10" endLine="130" endColumn="18" startOffset="3045" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="493" target="525">
        <position xmi:type="position:Position" xmi:id="494" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="131" endOffset="3071" startColumn="5" endLine="131" endColumn="8" startOffset="3068" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="495">
          <position xmi:type="position:Position" xmi:id="496" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="131" endOffset="3081" startColumn="10" endLine="131" endColumn="18" startOffset="3073" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="497" event="37">
            <position xmi:type="position:Position" xmi:id="498" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="131" endOffset="3081" startColumn="10" endLine="131" endColumn="18" startOffset="3073" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="499">
              <position xmi:type="position:Position" xmi:id="500" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="131" endOffset="3081" startColumn="10" endLine="131" endColumn="18" startOffset="3073" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="501" value="true">
        <position xmi:type="position:Position" xmi:id="502" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="129" endOffset="3033" startColumn="5" endLine="129" endColumn="10" startOffset="3028" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="503">
          <position xmi:type="position:Position" xmi:id="504" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="129" endOffset="3033" startColumn="5" endLine="129" endColumn="10" startOffset="3028" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="505" name="q3">
      <position xmi:type="position:Position" xmi:id="506" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="133" endOffset="3105" startColumn="12" endLine="133" endColumn="13" startOffset="3104" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="507" target="483">
        <position xmi:type="position:Position" xmi:id="508" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="135" endOffset="3127" startColumn="5" endLine="135" endColumn="8" startOffset="3124" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="509">
          <position xmi:type="position:Position" xmi:id="510" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="135" endOffset="3134" startColumn="10" endLine="135" endColumn="15" startOffset="3129" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="511" event="21">
            <position xmi:type="position:Position" xmi:id="512" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="135" endOffset="3134" startColumn="10" endLine="135" endColumn="15" startOffset="3129" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="513">
              <position xmi:type="position:Position" xmi:id="514" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="135" endOffset="3134" startColumn="10" endLine="135" endColumn="15" startOffset="3129" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="515">
          <position xmi:type="position:Position" xmi:id="516" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="135" endOffset="3144" startColumn="18" endLine="135" endColumn="25" startOffset="3137" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="517" event="55">
            <position xmi:type="position:Position" xmi:id="518" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="135" endOffset="3144" startColumn="18" endLine="135" endColumn="25" startOffset="3137" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="519">
              <position xmi:type="position:Position" xmi:id="520" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="135" endOffset="3144" startColumn="18" endLine="135" endColumn="25" startOffset="3137" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="521" value="true">
        <position xmi:type="position:Position" xmi:id="522" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="134" endOffset="3117" startColumn="5" endLine="134" endColumn="10" startOffset="3112" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="523">
          <position xmi:type="position:Position" xmi:id="524" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="134" endOffset="3117" startColumn="5" endLine="134" endColumn="10" startOffset="3112" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="525" name="q4">
      <position xmi:type="position:Position" xmi:id="526" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="137" endOffset="3168" startColumn="12" endLine="137" endColumn="13" startOffset="3167" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="527" target="483">
        <position xmi:type="position:Position" xmi:id="528" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="139" endOffset="3190" startColumn="5" endLine="139" endColumn="8" startOffset="3187" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="529">
          <position xmi:type="position:Position" xmi:id="530" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="139" endOffset="3197" startColumn="10" endLine="139" endColumn="15" startOffset="3192" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="531" event="23">
            <position xmi:type="position:Position" xmi:id="532" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="139" endOffset="3197" startColumn="10" endLine="139" endColumn="15" startOffset="3192" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="533">
              <position xmi:type="position:Position" xmi:id="534" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="139" endOffset="3197" startColumn="10" endLine="139" endColumn="15" startOffset="3192" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="535">
          <position xmi:type="position:Position" xmi:id="536" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="139" endOffset="3207" startColumn="18" endLine="139" endColumn="25" startOffset="3200" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="537" event="57">
            <position xmi:type="position:Position" xmi:id="538" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="139" endOffset="3207" startColumn="18" endLine="139" endColumn="25" startOffset="3200" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="539">
              <position xmi:type="position:Position" xmi:id="540" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="139" endOffset="3207" startColumn="18" endLine="139" endColumn="25" startOffset="3200" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="541" value="true">
        <position xmi:type="position:Position" xmi:id="542" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="138" endOffset="3180" startColumn="5" endLine="138" endColumn="10" startOffset="3175" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="543">
          <position xmi:type="position:Position" xmi:id="544" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="138" endOffset="3180" startColumn="5" endLine="138" endColumn="10" startOffset="3175" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="545" name="FollowerCycle" kind="Requirement">
    <position xmi:type="position:Position" xmi:id="546" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="142" endOffset="3247" startColumn="13" endLine="142" endColumn="25" startOffset="3235" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="547" name="q1">
      <position xmi:type="position:Position" xmi:id="548" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="143" endOffset="3269" startColumn="12" endLine="143" endColumn="13" startOffset="3268" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="549" value="true">
        <position xmi:type="position:Position" xmi:id="550" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="144" endOffset="3282" startColumn="5" endLine="144" endColumn="11" startOffset="3276" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="551">
          <position xmi:type="position:Position" xmi:id="552" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="144" endOffset="3282" startColumn="5" endLine="144" endColumn="11" startOffset="3276" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="553" target="587">
        <position xmi:type="position:Position" xmi:id="554" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="145" endOffset="3300" startColumn="5" endLine="145" endColumn="8" startOffset="3297" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="555">
          <position xmi:type="position:Position" xmi:id="556" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="145" endOffset="3309" startColumn="10" endLine="145" endColumn="17" startOffset="3302" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="557" event="49">
            <position xmi:type="position:Position" xmi:id="558" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="145" endOffset="3309" startColumn="10" endLine="145" endColumn="17" startOffset="3302" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="559">
              <position xmi:type="position:Position" xmi:id="560" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="145" endOffset="3309" startColumn="10" endLine="145" endColumn="17" startOffset="3302" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="561" target="617">
        <position xmi:type="position:Position" xmi:id="562" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="146" endOffset="3327" startColumn="5" endLine="146" endColumn="8" startOffset="3324" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="563">
          <position xmi:type="position:Position" xmi:id="564" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="146" endOffset="3335" startColumn="10" endLine="146" endColumn="16" startOffset="3329" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="565" event="53">
            <position xmi:type="position:Position" xmi:id="566" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="146" endOffset="3335" startColumn="10" endLine="146" endColumn="16" startOffset="3329" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="567">
              <position xmi:type="position:Position" xmi:id="568" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="146" endOffset="3335" startColumn="10" endLine="146" endColumn="16" startOffset="3329" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="569">
        <position xmi:type="position:Position" xmi:id="570" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="147" endOffset="3353" startColumn="5" endLine="147" endColumn="8" startOffset="3350" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="571">
          <position xmi:type="position:Position" xmi:id="572" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="147" endOffset="3363" startColumn="10" endLine="147" endColumn="18" startOffset="3355" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="573" event="41">
            <position xmi:type="position:Position" xmi:id="574" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="147" endOffset="3363" startColumn="10" endLine="147" endColumn="18" startOffset="3355" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="575">
              <position xmi:type="position:Position" xmi:id="576" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="147" endOffset="3363" startColumn="10" endLine="147" endColumn="18" startOffset="3355" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="577">
          <position xmi:type="position:Position" xmi:id="578" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="147" endOffset="3374" startColumn="21" endLine="147" endColumn="29" startOffset="3366" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="579" event="39">
            <position xmi:type="position:Position" xmi:id="580" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="147" endOffset="3374" startColumn="21" endLine="147" endColumn="29" startOffset="3366" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="581">
              <position xmi:type="position:Position" xmi:id="582" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="147" endOffset="3374" startColumn="21" endLine="147" endColumn="29" startOffset="3366" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="583" value="true">
        <position xmi:type="position:Position" xmi:id="584" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="144" endOffset="3290" startColumn="14" endLine="144" endColumn="19" startOffset="3285" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="585">
          <position xmi:type="position:Position" xmi:id="586" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="144" endOffset="3290" startColumn="14" endLine="144" endColumn="19" startOffset="3285" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="587" name="q2">
      <position xmi:type="position:Position" xmi:id="588" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="149" endOffset="3390" startColumn="12" endLine="149" endColumn="13" startOffset="3389" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="589" target="647">
        <position xmi:type="position:Position" xmi:id="590" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="151" endOffset="3412" startColumn="5" endLine="151" endColumn="8" startOffset="3409" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="591">
          <position xmi:type="position:Position" xmi:id="592" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="151" endOffset="3422" startColumn="10" endLine="151" endColumn="18" startOffset="3414" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="593" event="39">
            <position xmi:type="position:Position" xmi:id="594" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="151" endOffset="3422" startColumn="10" endLine="151" endColumn="18" startOffset="3414" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="595">
              <position xmi:type="position:Position" xmi:id="596" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="151" endOffset="3422" startColumn="10" endLine="151" endColumn="18" startOffset="3414" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="597">
        <position xmi:type="position:Position" xmi:id="598" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="152" endOffset="3440" startColumn="5" endLine="152" endColumn="8" startOffset="3437" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="599">
          <position xmi:type="position:Position" xmi:id="600" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="152" endOffset="3450" startColumn="10" endLine="152" endColumn="18" startOffset="3442" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="601" event="41">
            <position xmi:type="position:Position" xmi:id="602" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="152" endOffset="3450" startColumn="10" endLine="152" endColumn="18" startOffset="3442" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="603">
              <position xmi:type="position:Position" xmi:id="604" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="152" endOffset="3450" startColumn="10" endLine="152" endColumn="18" startOffset="3442" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="605">
        <position xmi:type="position:Position" xmi:id="606" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="153" endOffset="3460" startColumn="5" endLine="153" endColumn="8" startOffset="3457" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="607">
          <position xmi:type="position:Position" xmi:id="608" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="153" endOffset="3467" startColumn="10" endLine="153" endColumn="15" startOffset="3462" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="609" event="17">
            <position xmi:type="position:Position" xmi:id="610" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="153" endOffset="3467" startColumn="10" endLine="153" endColumn="15" startOffset="3462" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="611">
              <position xmi:type="position:Position" xmi:id="612" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="153" endOffset="3467" startColumn="10" endLine="153" endColumn="15" startOffset="3462" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="613" value="true">
        <position xmi:type="position:Position" xmi:id="614" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="150" endOffset="3402" startColumn="5" endLine="150" endColumn="10" startOffset="3397" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="615">
          <position xmi:type="position:Position" xmi:id="616" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="150" endOffset="3402" startColumn="5" endLine="150" endColumn="10" startOffset="3397" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="617" name="q3">
      <position xmi:type="position:Position" xmi:id="618" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="155" endOffset="3483" startColumn="12" endLine="155" endColumn="13" startOffset="3482" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="619" target="661">
        <position xmi:type="position:Position" xmi:id="620" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="157" endOffset="3505" startColumn="5" endLine="157" endColumn="8" startOffset="3502" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="621">
          <position xmi:type="position:Position" xmi:id="622" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="157" endOffset="3515" startColumn="10" endLine="157" endColumn="18" startOffset="3507" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="623" event="41">
            <position xmi:type="position:Position" xmi:id="624" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="157" endOffset="3515" startColumn="10" endLine="157" endColumn="18" startOffset="3507" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="625">
              <position xmi:type="position:Position" xmi:id="626" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="157" endOffset="3515" startColumn="10" endLine="157" endColumn="18" startOffset="3507" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="627">
        <position xmi:type="position:Position" xmi:id="628" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="158" endOffset="3533" startColumn="5" endLine="158" endColumn="8" startOffset="3530" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="629">
          <position xmi:type="position:Position" xmi:id="630" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="158" endOffset="3543" startColumn="10" endLine="158" endColumn="18" startOffset="3535" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="631" event="39">
            <position xmi:type="position:Position" xmi:id="632" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="158" endOffset="3543" startColumn="10" endLine="158" endColumn="18" startOffset="3535" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="633">
              <position xmi:type="position:Position" xmi:id="634" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="158" endOffset="3543" startColumn="10" endLine="158" endColumn="18" startOffset="3535" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="635">
        <position xmi:type="position:Position" xmi:id="636" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="159" endOffset="3553" startColumn="5" endLine="159" endColumn="8" startOffset="3550" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="637">
          <position xmi:type="position:Position" xmi:id="638" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="159" endOffset="3560" startColumn="10" endLine="159" endColumn="15" startOffset="3555" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="639" event="19">
            <position xmi:type="position:Position" xmi:id="640" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="159" endOffset="3560" startColumn="10" endLine="159" endColumn="15" startOffset="3555" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="641">
              <position xmi:type="position:Position" xmi:id="642" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="159" endOffset="3560" startColumn="10" endLine="159" endColumn="15" startOffset="3555" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="643" value="true">
        <position xmi:type="position:Position" xmi:id="644" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="156" endOffset="3495" startColumn="5" endLine="156" endColumn="10" startOffset="3490" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="645">
          <position xmi:type="position:Position" xmi:id="646" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="156" endOffset="3495" startColumn="5" endLine="156" endColumn="10" startOffset="3490" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="647" name="q4">
      <position xmi:type="position:Position" xmi:id="648" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="161" endOffset="3576" startColumn="12" endLine="161" endColumn="13" startOffset="3575" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="649" target="675">
        <position xmi:type="position:Position" xmi:id="650" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="163" endOffset="3598" startColumn="5" endLine="163" endColumn="8" startOffset="3595" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="651">
          <position xmi:type="position:Position" xmi:id="652" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="163" endOffset="3605" startColumn="10" endLine="163" endColumn="15" startOffset="3600" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="653" event="25">
            <position xmi:type="position:Position" xmi:id="654" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="163" endOffset="3605" startColumn="10" endLine="163" endColumn="15" startOffset="3600" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="655">
              <position xmi:type="position:Position" xmi:id="656" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="163" endOffset="3605" startColumn="10" endLine="163" endColumn="15" startOffset="3600" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="657" value="true">
        <position xmi:type="position:Position" xmi:id="658" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="162" endOffset="3588" startColumn="5" endLine="162" endColumn="10" startOffset="3583" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="659">
          <position xmi:type="position:Position" xmi:id="660" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="162" endOffset="3588" startColumn="5" endLine="162" endColumn="10" startOffset="3583" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="661" name="q5">
      <position xmi:type="position:Position" xmi:id="662" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="165" endOffset="3629" startColumn="12" endLine="165" endColumn="13" startOffset="3628" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="663" target="675">
        <position xmi:type="position:Position" xmi:id="664" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="167" endOffset="3651" startColumn="5" endLine="167" endColumn="8" startOffset="3648" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="665">
          <position xmi:type="position:Position" xmi:id="666" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="167" endOffset="3658" startColumn="10" endLine="167" endColumn="15" startOffset="3653" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="667" event="27">
            <position xmi:type="position:Position" xmi:id="668" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="167" endOffset="3658" startColumn="10" endLine="167" endColumn="15" startOffset="3653" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="669">
              <position xmi:type="position:Position" xmi:id="670" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="167" endOffset="3658" startColumn="10" endLine="167" endColumn="15" startOffset="3653" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="671" value="true">
        <position xmi:type="position:Position" xmi:id="672" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="166" endOffset="3641" startColumn="5" endLine="166" endColumn="10" startOffset="3636" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="673">
          <position xmi:type="position:Position" xmi:id="674" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="166" endOffset="3641" startColumn="5" endLine="166" endColumn="10" startOffset="3636" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="675" name="q6">
      <position xmi:type="position:Position" xmi:id="676" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="169" endOffset="3682" startColumn="12" endLine="169" endColumn="13" startOffset="3681" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="677" target="689">
        <position xmi:type="position:Position" xmi:id="678" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="171" endOffset="3704" startColumn="5" endLine="171" endColumn="8" startOffset="3701" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="679">
          <position xmi:type="position:Position" xmi:id="680" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="171" endOffset="3709" startColumn="10" endLine="171" endColumn="13" startOffset="3706" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="681" event="47">
            <position xmi:type="position:Position" xmi:id="682" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="171" endOffset="3709" startColumn="10" endLine="171" endColumn="13" startOffset="3706" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="683">
              <position xmi:type="position:Position" xmi:id="684" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="171" endOffset="3709" startColumn="10" endLine="171" endColumn="13" startOffset="3706" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="685" value="true">
        <position xmi:type="position:Position" xmi:id="686" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="170" endOffset="3694" startColumn="5" endLine="170" endColumn="10" startOffset="3689" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="687">
          <position xmi:type="position:Position" xmi:id="688" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="170" endOffset="3694" startColumn="5" endLine="170" endColumn="10" startOffset="3689" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="689" name="q7">
      <position xmi:type="position:Position" xmi:id="690" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="173" endOffset="3733" startColumn="12" endLine="173" endColumn="13" startOffset="3732" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="691">
        <position xmi:type="position:Position" xmi:id="692" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="175" endOffset="3755" startColumn="5" endLine="175" endColumn="8" startOffset="3752" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="693">
          <position xmi:type="position:Position" xmi:id="694" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="175" endOffset="3765" startColumn="10" endLine="175" endColumn="18" startOffset="3757" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="695" event="41">
            <position xmi:type="position:Position" xmi:id="696" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="175" endOffset="3765" startColumn="10" endLine="175" endColumn="18" startOffset="3757" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="697">
              <position xmi:type="position:Position" xmi:id="698" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="175" endOffset="3765" startColumn="10" endLine="175" endColumn="18" startOffset="3757" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="699">
          <position xmi:type="position:Position" xmi:id="700" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="175" endOffset="3776" startColumn="21" endLine="175" endColumn="29" startOffset="3768" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="701" event="39">
            <position xmi:type="position:Position" xmi:id="702" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="175" endOffset="3776" startColumn="21" endLine="175" endColumn="29" startOffset="3768" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="703">
              <position xmi:type="position:Position" xmi:id="704" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="175" endOffset="3776" startColumn="21" endLine="175" endColumn="29" startOffset="3768" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="705">
        <position xmi:type="position:Position" xmi:id="706" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="176" endOffset="3786" startColumn="5" endLine="176" endColumn="8" startOffset="3783" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="707">
          <position xmi:type="position:Position" xmi:id="708" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="176" endOffset="3792" startColumn="10" endLine="176" endColumn="14" startOffset="3788" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="709" event="29">
            <position xmi:type="position:Position" xmi:id="710" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="176" endOffset="3792" startColumn="10" endLine="176" endColumn="14" startOffset="3788" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="711">
              <position xmi:type="position:Position" xmi:id="712" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="176" endOffset="3792" startColumn="10" endLine="176" endColumn="14" startOffset="3788" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="713" value="true">
        <position xmi:type="position:Position" xmi:id="714" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="174" endOffset="3745" startColumn="5" endLine="174" endColumn="10" startOffset="3740" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="715">
          <position xmi:type="position:Position" xmi:id="716" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="174" endOffset="3745" startColumn="5" endLine="174" endColumn="10" startOffset="3740" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="717" name="Transmission" kind="Requirement">
    <position xmi:type="position:Position" xmi:id="718" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="179" endOffset="3823" startColumn="13" endLine="179" endColumn="24" startOffset="3812" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="719" name="q1">
      <position xmi:type="position:Position" xmi:id="720" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="180" endOffset="3845" startColumn="12" endLine="180" endColumn="13" startOffset="3844" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="721" value="true">
        <position xmi:type="position:Position" xmi:id="722" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="181" endOffset="3858" startColumn="5" endLine="181" endColumn="11" startOffset="3852" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="723">
          <position xmi:type="position:Position" xmi:id="724" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="181" endOffset="3858" startColumn="5" endLine="181" endColumn="11" startOffset="3852" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="725" target="781">
        <position xmi:type="position:Position" xmi:id="726" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3876" startColumn="5" endLine="182" endColumn="8" startOffset="3873" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="727">
          <position xmi:type="position:Position" xmi:id="728" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3883" startColumn="10" endLine="182" endColumn="15" startOffset="3878" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="729" event="17">
            <position xmi:type="position:Position" xmi:id="730" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3883" startColumn="10" endLine="182" endColumn="15" startOffset="3878" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="731">
              <position xmi:type="position:Position" xmi:id="732" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3883" startColumn="10" endLine="182" endColumn="15" startOffset="3878" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="733">
          <position xmi:type="position:Position" xmi:id="734" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3891" startColumn="18" endLine="182" endColumn="23" startOffset="3886" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="735" event="19">
            <position xmi:type="position:Position" xmi:id="736" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3891" startColumn="18" endLine="182" endColumn="23" startOffset="3886" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="737">
              <position xmi:type="position:Position" xmi:id="738" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3891" startColumn="18" endLine="182" endColumn="23" startOffset="3886" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="739">
          <position xmi:type="position:Position" xmi:id="740" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3899" startColumn="26" endLine="182" endColumn="31" startOffset="3894" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="741" event="21">
            <position xmi:type="position:Position" xmi:id="742" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3899" startColumn="26" endLine="182" endColumn="31" startOffset="3894" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="743">
              <position xmi:type="position:Position" xmi:id="744" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3899" startColumn="26" endLine="182" endColumn="31" startOffset="3894" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="745">
          <position xmi:type="position:Position" xmi:id="746" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3907" startColumn="34" endLine="182" endColumn="39" startOffset="3902" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="747" event="23">
            <position xmi:type="position:Position" xmi:id="748" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3907" startColumn="34" endLine="182" endColumn="39" startOffset="3902" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="749">
              <position xmi:type="position:Position" xmi:id="750" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3907" startColumn="34" endLine="182" endColumn="39" startOffset="3902" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="751">
          <position xmi:type="position:Position" xmi:id="752" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3915" startColumn="42" endLine="182" endColumn="47" startOffset="3910" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="753" event="25">
            <position xmi:type="position:Position" xmi:id="754" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3915" startColumn="42" endLine="182" endColumn="47" startOffset="3910" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="755">
              <position xmi:type="position:Position" xmi:id="756" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3915" startColumn="42" endLine="182" endColumn="47" startOffset="3910" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="757">
          <position xmi:type="position:Position" xmi:id="758" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3923" startColumn="50" endLine="182" endColumn="55" startOffset="3918" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="759" event="27">
            <position xmi:type="position:Position" xmi:id="760" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3923" startColumn="50" endLine="182" endColumn="55" startOffset="3918" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="761">
              <position xmi:type="position:Position" xmi:id="762" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3923" startColumn="50" endLine="182" endColumn="55" startOffset="3918" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="763">
          <position xmi:type="position:Position" xmi:id="764" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3930" startColumn="58" endLine="182" endColumn="62" startOffset="3926" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="765" event="29">
            <position xmi:type="position:Position" xmi:id="766" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3930" startColumn="58" endLine="182" endColumn="62" startOffset="3926" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="767">
              <position xmi:type="position:Position" xmi:id="768" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="182" endOffset="3930" startColumn="58" endLine="182" endColumn="62" startOffset="3926" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="769">
        <position xmi:type="position:Position" xmi:id="770" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="183" endOffset="3948" startColumn="5" endLine="183" endColumn="8" startOffset="3945" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="771">
          <position xmi:type="position:Position" xmi:id="772" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="183" endOffset="3956" startColumn="10" endLine="183" endColumn="16" startOffset="3950" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="773" event="31">
            <position xmi:type="position:Position" xmi:id="774" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="183" endOffset="3956" startColumn="10" endLine="183" endColumn="16" startOffset="3950" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="775">
              <position xmi:type="position:Position" xmi:id="776" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="183" endOffset="3956" startColumn="10" endLine="183" endColumn="16" startOffset="3950" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="777" value="true">
        <position xmi:type="position:Position" xmi:id="778" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="181" endOffset="3866" startColumn="14" endLine="181" endColumn="19" startOffset="3861" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="779">
          <position xmi:type="position:Position" xmi:id="780" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="181" endOffset="3866" startColumn="14" endLine="181" endColumn="19" startOffset="3861" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="781" name="q2">
      <position xmi:type="position:Position" xmi:id="782" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="185" endOffset="3972" startColumn="12" endLine="185" endColumn="13" startOffset="3971" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="783" target="719">
        <position xmi:type="position:Position" xmi:id="784" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="187" endOffset="3994" startColumn="5" endLine="187" endColumn="8" startOffset="3991" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="785">
          <position xmi:type="position:Position" xmi:id="786" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="187" endOffset="4002" startColumn="10" endLine="187" endColumn="16" startOffset="3996" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="787" event="15">
            <position xmi:type="position:Position" xmi:id="788" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="187" endOffset="4002" startColumn="10" endLine="187" endColumn="16" startOffset="3996" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="789">
              <position xmi:type="position:Position" xmi:id="790" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="187" endOffset="4002" startColumn="10" endLine="187" endColumn="16" startOffset="3996" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="791" value="true">
        <position xmi:type="position:Position" xmi:id="792" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="186" endOffset="3984" startColumn="5" endLine="186" endColumn="10" startOffset="3979" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="793">
          <position xmi:type="position:Position" xmi:id="794" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="186" endOffset="3984" startColumn="5" endLine="186" endColumn="10" startOffset="3979" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="795" name="Equilibrium" kind="Requirement">
    <position xmi:type="position:Position" xmi:id="796" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="190" endOffset="4040" startColumn="13" endLine="190" endColumn="23" startOffset="4030" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="797" name="q1">
      <position xmi:type="position:Position" xmi:id="798" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="191" endOffset="4062" startColumn="12" endLine="191" endColumn="13" startOffset="4061" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="799" value="true">
        <position xmi:type="position:Position" xmi:id="800" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="192" endOffset="4075" startColumn="5" endLine="192" endColumn="11" startOffset="4069" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="801">
          <position xmi:type="position:Position" xmi:id="802" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="192" endOffset="4075" startColumn="5" endLine="192" endColumn="11" startOffset="4069" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="803" target="823">
        <position xmi:type="position:Position" xmi:id="804" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="193" endOffset="4093" startColumn="5" endLine="193" endColumn="8" startOffset="4090" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="805">
          <position xmi:type="position:Position" xmi:id="806" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="193" endOffset="4100" startColumn="10" endLine="193" endColumn="15" startOffset="4095" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="807" event="23">
            <position xmi:type="position:Position" xmi:id="808" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="193" endOffset="4100" startColumn="10" endLine="193" endColumn="15" startOffset="4095" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="809">
              <position xmi:type="position:Position" xmi:id="810" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="193" endOffset="4100" startColumn="10" endLine="193" endColumn="15" startOffset="4095" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="811" target="845">
        <position xmi:type="position:Position" xmi:id="812" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="194" endOffset="4118" startColumn="5" endLine="194" endColumn="8" startOffset="4115" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="813">
          <position xmi:type="position:Position" xmi:id="814" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="194" endOffset="4125" startColumn="10" endLine="194" endColumn="15" startOffset="4120" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="815" event="21">
            <position xmi:type="position:Position" xmi:id="816" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="194" endOffset="4125" startColumn="10" endLine="194" endColumn="15" startOffset="4120" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="817">
              <position xmi:type="position:Position" xmi:id="818" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="194" endOffset="4125" startColumn="10" endLine="194" endColumn="15" startOffset="4120" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="819" value="true">
        <position xmi:type="position:Position" xmi:id="820" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="192" endOffset="4083" startColumn="14" endLine="192" endColumn="19" startOffset="4078" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="821">
          <position xmi:type="position:Position" xmi:id="822" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="192" endOffset="4083" startColumn="14" endLine="192" endColumn="19" startOffset="4078" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="823" name="q2">
      <position xmi:type="position:Position" xmi:id="824" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="196" endOffset="4149" startColumn="12" endLine="196" endColumn="13" startOffset="4148" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="825" target="797">
        <position xmi:type="position:Position" xmi:id="826" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="198" endOffset="4171" startColumn="5" endLine="198" endColumn="8" startOffset="4168" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="827">
          <position xmi:type="position:Position" xmi:id="828" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="198" endOffset="4178" startColumn="10" endLine="198" endColumn="15" startOffset="4173" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="829" event="21">
            <position xmi:type="position:Position" xmi:id="830" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="198" endOffset="4178" startColumn="10" endLine="198" endColumn="15" startOffset="4173" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="831">
              <position xmi:type="position:Position" xmi:id="832" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="198" endOffset="4178" startColumn="10" endLine="198" endColumn="15" startOffset="4173" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="833">
        <position xmi:type="position:Position" xmi:id="834" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="199" endOffset="4196" startColumn="5" endLine="199" endColumn="8" startOffset="4193" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="835">
          <position xmi:type="position:Position" xmi:id="836" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="199" endOffset="4205" startColumn="10" endLine="199" endColumn="17" startOffset="4198" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="837" event="57">
            <position xmi:type="position:Position" xmi:id="838" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="199" endOffset="4205" startColumn="10" endLine="199" endColumn="17" startOffset="4198" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="839">
              <position xmi:type="position:Position" xmi:id="840" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="199" endOffset="4205" startColumn="10" endLine="199" endColumn="17" startOffset="4198" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="841" value="true">
        <position xmi:type="position:Position" xmi:id="842" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="197" endOffset="4161" startColumn="5" endLine="197" endColumn="10" startOffset="4156" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="843">
          <position xmi:type="position:Position" xmi:id="844" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="197" endOffset="4161" startColumn="5" endLine="197" endColumn="10" startOffset="4156" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="845" name="q3">
      <position xmi:type="position:Position" xmi:id="846" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="201" endOffset="4221" startColumn="12" endLine="201" endColumn="13" startOffset="4220" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="847" target="797">
        <position xmi:type="position:Position" xmi:id="848" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="203" endOffset="4243" startColumn="5" endLine="203" endColumn="8" startOffset="4240" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="849">
          <position xmi:type="position:Position" xmi:id="850" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="203" endOffset="4250" startColumn="10" endLine="203" endColumn="15" startOffset="4245" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="851" event="23">
            <position xmi:type="position:Position" xmi:id="852" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="203" endOffset="4250" startColumn="10" endLine="203" endColumn="15" startOffset="4245" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="853">
              <position xmi:type="position:Position" xmi:id="854" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="203" endOffset="4250" startColumn="10" endLine="203" endColumn="15" startOffset="4245" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="855">
        <position xmi:type="position:Position" xmi:id="856" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="204" endOffset="4268" startColumn="5" endLine="204" endColumn="8" startOffset="4265" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="857">
          <position xmi:type="position:Position" xmi:id="858" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="204" endOffset="4277" startColumn="10" endLine="204" endColumn="17" startOffset="4270" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="859" event="55">
            <position xmi:type="position:Position" xmi:id="860" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="204" endOffset="4277" startColumn="10" endLine="204" endColumn="17" startOffset="4270" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="861">
              <position xmi:type="position:Position" xmi:id="862" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="204" endOffset="4277" startColumn="10" endLine="204" endColumn="17" startOffset="4270" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="863" value="true">
        <position xmi:type="position:Position" xmi:id="864" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="202" endOffset="4233" startColumn="5" endLine="202" endColumn="10" startOffset="4228" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="865">
          <position xmi:type="position:Position" xmi:id="866" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="202" endOffset="4233" startColumn="5" endLine="202" endColumn="10" startOffset="4228" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
  </components>
  <components xmi:type="automata:Automaton" xmi:id="867" name="Relay" kind="Requirement">
    <position xmi:type="position:Position" xmi:id="868" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="207" endOffset="4301" startColumn="13" endLine="207" endColumn="17" startOffset="4297" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
    <locations xmi:type="automata:Location" xmi:id="869" name="q1">
      <position xmi:type="position:Position" xmi:id="870" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="208" endOffset="4323" startColumn="12" endLine="208" endColumn="13" startOffset="4322" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <initials xmi:type="expressions:BoolExpression" xmi:id="871" value="true">
        <position xmi:type="position:Position" xmi:id="872" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="209" endOffset="4336" startColumn="5" endLine="209" endColumn="11" startOffset="4330" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="873">
          <position xmi:type="position:Position" xmi:id="874" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="209" endOffset="4336" startColumn="5" endLine="209" endColumn="11" startOffset="4330" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </initials>
      <edges xmi:type="automata:Edge" xmi:id="875" target="925">
        <position xmi:type="position:Position" xmi:id="876" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="210" endOffset="4354" startColumn="5" endLine="210" endColumn="8" startOffset="4351" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="877">
          <position xmi:type="position:Position" xmi:id="878" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="210" endOffset="4359" startColumn="10" endLine="210" endColumn="13" startOffset="4356" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="879" event="47">
            <position xmi:type="position:Position" xmi:id="880" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="210" endOffset="4359" startColumn="10" endLine="210" endColumn="13" startOffset="4356" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="881">
              <position xmi:type="position:Position" xmi:id="882" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="210" endOffset="4359" startColumn="10" endLine="210" endColumn="13" startOffset="4356" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <edges xmi:type="automata:Edge" xmi:id="883">
        <position xmi:type="position:Position" xmi:id="884" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4377" startColumn="5" endLine="211" endColumn="8" startOffset="4374" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="885">
          <position xmi:type="position:Position" xmi:id="886" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4387" startColumn="10" endLine="211" endColumn="18" startOffset="4379" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="887" event="35">
            <position xmi:type="position:Position" xmi:id="888" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4387" startColumn="10" endLine="211" endColumn="18" startOffset="4379" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="889">
              <position xmi:type="position:Position" xmi:id="890" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4387" startColumn="10" endLine="211" endColumn="18" startOffset="4379" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="891">
          <position xmi:type="position:Position" xmi:id="892" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4398" startColumn="21" endLine="211" endColumn="29" startOffset="4390" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="893" event="37">
            <position xmi:type="position:Position" xmi:id="894" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4398" startColumn="21" endLine="211" endColumn="29" startOffset="4390" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="895">
              <position xmi:type="position:Position" xmi:id="896" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4398" startColumn="21" endLine="211" endColumn="29" startOffset="4390" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="897">
          <position xmi:type="position:Position" xmi:id="898" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4409" startColumn="32" endLine="211" endColumn="40" startOffset="4401" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="899" event="39">
            <position xmi:type="position:Position" xmi:id="900" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4409" startColumn="32" endLine="211" endColumn="40" startOffset="4401" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="901">
              <position xmi:type="position:Position" xmi:id="902" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4409" startColumn="32" endLine="211" endColumn="40" startOffset="4401" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="903">
          <position xmi:type="position:Position" xmi:id="904" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4420" startColumn="43" endLine="211" endColumn="51" startOffset="4412" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="905" event="41">
            <position xmi:type="position:Position" xmi:id="906" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4420" startColumn="43" endLine="211" endColumn="51" startOffset="4412" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="907">
              <position xmi:type="position:Position" xmi:id="908" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4420" startColumn="43" endLine="211" endColumn="51" startOffset="4412" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="909">
          <position xmi:type="position:Position" xmi:id="910" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4431" startColumn="54" endLine="211" endColumn="62" startOffset="4423" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="911" event="43">
            <position xmi:type="position:Position" xmi:id="912" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4431" startColumn="54" endLine="211" endColumn="62" startOffset="4423" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="913">
              <position xmi:type="position:Position" xmi:id="914" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4431" startColumn="54" endLine="211" endColumn="62" startOffset="4423" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="915">
          <position xmi:type="position:Position" xmi:id="916" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4442" startColumn="65" endLine="211" endColumn="73" startOffset="4434" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="917" event="45">
            <position xmi:type="position:Position" xmi:id="918" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4442" startColumn="65" endLine="211" endColumn="73" startOffset="4434" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="919">
              <position xmi:type="position:Position" xmi:id="920" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="211" endOffset="4442" startColumn="65" endLine="211" endColumn="73" startOffset="4434" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="921" value="true">
        <position xmi:type="position:Position" xmi:id="922" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="209" endOffset="4344" startColumn="14" endLine="209" endColumn="19" startOffset="4339" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="923">
          <position xmi:type="position:Position" xmi:id="924" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="209" endOffset="4344" startColumn="14" endLine="209" endColumn="19" startOffset="4339" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="925" name="q2">
      <position xmi:type="position:Position" xmi:id="926" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="213" endOffset="4458" startColumn="12" endLine="213" endColumn="13" startOffset="4457" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="927" target="969">
        <position xmi:type="position:Position" xmi:id="928" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4480" startColumn="5" endLine="215" endColumn="8" startOffset="4477" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="929">
          <position xmi:type="position:Position" xmi:id="930" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4490" startColumn="10" endLine="215" endColumn="18" startOffset="4482" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="931" event="35">
            <position xmi:type="position:Position" xmi:id="932" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4490" startColumn="10" endLine="215" endColumn="18" startOffset="4482" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="933">
              <position xmi:type="position:Position" xmi:id="934" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4490" startColumn="10" endLine="215" endColumn="18" startOffset="4482" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="935">
          <position xmi:type="position:Position" xmi:id="936" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4501" startColumn="21" endLine="215" endColumn="29" startOffset="4493" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="937" event="37">
            <position xmi:type="position:Position" xmi:id="938" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4501" startColumn="21" endLine="215" endColumn="29" startOffset="4493" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="939">
              <position xmi:type="position:Position" xmi:id="940" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4501" startColumn="21" endLine="215" endColumn="29" startOffset="4493" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="941">
          <position xmi:type="position:Position" xmi:id="942" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4512" startColumn="32" endLine="215" endColumn="40" startOffset="4504" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="943" event="39">
            <position xmi:type="position:Position" xmi:id="944" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4512" startColumn="32" endLine="215" endColumn="40" startOffset="4504" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="945">
              <position xmi:type="position:Position" xmi:id="946" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4512" startColumn="32" endLine="215" endColumn="40" startOffset="4504" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="947">
          <position xmi:type="position:Position" xmi:id="948" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4523" startColumn="43" endLine="215" endColumn="51" startOffset="4515" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="949" event="41">
            <position xmi:type="position:Position" xmi:id="950" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4523" startColumn="43" endLine="215" endColumn="51" startOffset="4515" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="951">
              <position xmi:type="position:Position" xmi:id="952" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4523" startColumn="43" endLine="215" endColumn="51" startOffset="4515" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="953">
          <position xmi:type="position:Position" xmi:id="954" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4534" startColumn="54" endLine="215" endColumn="62" startOffset="4526" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="955" event="43">
            <position xmi:type="position:Position" xmi:id="956" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4534" startColumn="54" endLine="215" endColumn="62" startOffset="4526" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="957">
              <position xmi:type="position:Position" xmi:id="958" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4534" startColumn="54" endLine="215" endColumn="62" startOffset="4526" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
        <events xmi:type="automata:EdgeEvent" xmi:id="959">
          <position xmi:type="position:Position" xmi:id="960" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4545" startColumn="65" endLine="215" endColumn="73" startOffset="4537" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="961" event="45">
            <position xmi:type="position:Position" xmi:id="962" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4545" startColumn="65" endLine="215" endColumn="73" startOffset="4537" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="963">
              <position xmi:type="position:Position" xmi:id="964" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="215" endOffset="4545" startColumn="65" endLine="215" endColumn="73" startOffset="4537" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="965" value="true">
        <position xmi:type="position:Position" xmi:id="966" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="214" endOffset="4470" startColumn="5" endLine="214" endColumn="10" startOffset="4465" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="967">
          <position xmi:type="position:Position" xmi:id="968" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="214" endOffset="4470" startColumn="5" endLine="214" endColumn="10" startOffset="4465" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
    <locations xmi:type="automata:Location" xmi:id="969" name="q3">
      <position xmi:type="position:Position" xmi:id="970" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="217" endOffset="4569" startColumn="12" endLine="217" endColumn="13" startOffset="4568" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
      <edges xmi:type="automata:Edge" xmi:id="971" target="925">
        <position xmi:type="position:Position" xmi:id="972" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="219" endOffset="4591" startColumn="5" endLine="219" endColumn="8" startOffset="4588" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <events xmi:type="automata:EdgeEvent" xmi:id="973">
          <position xmi:type="position:Position" xmi:id="974" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="219" endOffset="4597" startColumn="10" endLine="219" endColumn="14" startOffset="4593" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
          <event xmi:type="expressions:EventExpression" xmi:id="975" event="29">
            <position xmi:type="position:Position" xmi:id="976" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="219" endOffset="4597" startColumn="10" endLine="219" endColumn="14" startOffset="4593" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            <type xmi:type="types:BoolType" xmi:id="977">
              <position xmi:type="position:Position" xmi:id="978" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="219" endOffset="4597" startColumn="10" endLine="219" endColumn="14" startOffset="4593" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
            </type>
          </event>
        </events>
      </edges>
      <markeds xmi:type="expressions:BoolExpression" xmi:id="979" value="true">
        <position xmi:type="position:Position" xmi:id="980" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="218" endOffset="4581" startColumn="5" endLine="218" endColumn="10" startOffset="4576" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        <type xmi:type="types:BoolType" xmi:id="981">
          <position xmi:type="position:Position" xmi:id="982" source="File &quot;C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif&quot;: " startLine="218" endOffset="4581" startColumn="5" endLine="218" endColumn="10" startOffset="4576" location="C:\Users\rober\Downloads\eclipse-escet-v8.0-win32.win32.x86_64\eclipse-escet-v8.0\workspace\CIFBenchmarks-8.0.0.v20250630-094957\swarm\swarm_formation.cif"/>
        </type>
      </markeds>
    </locations>
  </components>
</cif:Specification>
`;
const eventMap = ['moveEnded', 'receiveAB', 'receiveAG', 'receiveBB', 'receiveBG', 'receiveOB', 'receiveOG', 'setBlue', 'setGreen', 'setLeader', 'timeout', 'getMessage', 'ignoreOB', 'ignoreOG', 'join', 'moveFW', 'moveStop', 'msgStop', 'sendAB', 'sendAG', 'sendBB', 'sendBG', 'sendE', 'sendOB', 'sendOG', 'startTimer', 'turnCCW', 'turnCW'];
